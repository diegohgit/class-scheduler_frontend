import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useApi } from "./useApi";
import axiosClient from "../config/axios";


const { request } = useApi();

const getUser = async () => {

  const { success, response } = await request("GET", 
                                              "/api/user");

  if(!success) throw new Error("Failed to login");
  return response?.data;
}



//Get user information.
export const useUser = () => {

  return useQuery({ queryKey:['user'],
                    queryFn: getUser,
                    retry: false,
                  });
}



type RequestType = { email: string, password: string}
//Async function to get csrf-cookie
//and send user credentials.
const handleRequest = async(data: RequestType) => {

  await axiosClient({method: "GET", url: '/sanctum/csrf-cookie', });

  const { success, response } = await request("POST",
                                              "/login",
                                              data,);

  return {success, response};
}



interface MutationOptions {
  onSuccess?: (success: boolean) => void;
}

//Login mutation used to send user credentials.
export const useLoginMutation = (options?: MutationOptions) => {

  const queryClient = useQueryClient();

  return useMutation({
      mutationFn: handleRequest,
      onSuccess: (response) => {
        if(response?.success){

          //Add user information to 'user' queryData.
          queryClient.setQueryData(
             ['user'], response?.response?.data,
          );
        }

      options?.onSuccess?.(response?.success);
    },
  });
}



//Function used to send logout request using axiosClient.
export const handleLogout = async () => {

  const { data } = await axiosClient({method:'POST', url:'/logout', });

  const success = data?.success;

  if(!success) throw new Error('Failed to logout');
 
  return success;
}



interface MutationOptions {
  onSuccess?: (success: boolean) => void;
}
//Logout mutation.
export const useLogoutMutation = (options?: MutationOptions) => {

  const queryClient = useQueryClient();

  return useMutation({
      mutationFn: handleLogout,
      onSuccess: (success) => {

        if(success){
          queryClient.removeQueries({
            queryKey: ['user'],
          });
        }

      options?.onSuccess?.(success);
    },
  });
}