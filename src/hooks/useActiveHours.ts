import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useApi } from "./useApi";


const { request } = useApi();
//Send get request.
const fetchActiveHours = async () => {

  const { response } = await request("GET", 'api/active_hours/', );

  if(response?.data) return response.data;
}



//Get active hours.
export const useActiveHours = () => {
  return useQuery({ queryKey:  ["active_hours"],
                    queryFn:   () => fetchActiveHours(),
                    staleTime: Infinity,
                    gcTime:    1000 * 60 * 30,//30min
                    retry: false,
                  });
}



type ActiveHoursType = {
  from  : string;
  until : string;
}
//Async function to send active_hours mutation requests.
const handleMyRequest = async(data:ActiveHoursType) => {

  const { success, response } = await request('PUT',
                                              'api/active_hours/1',
                                              data,
                                              'Active hours updated.');
  return {success, response};
}


interface MutationOptions {
  onSuccess?: (success: boolean) => void;
}
//Mutation to create/update/delete students.
export const useActiveHrsMutation = (options?: MutationOptions) => {

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMyRequest,
    onSuccess: (response) =>{
      if(response?.success){

        const resActiveHrs = response?.response?.data;

        //Modify local caché data for active_hours
        queryClient.setQueryData(['active_hours'], (old:ActiveHoursType) => {
          if(!old) return old;

          return {...old,
                  from  : resActiveHrs?.from,
                  until : resActiveHrs?.until
          }
        });
      }

      options?.onSuccess?.(response?.success);
    }
  });
}