import { toast } from "react-toastify";
import axiosClient from "../config/axios";
import axios, { AxiosError } from "axios";

export const useApi = () => {

  const request = async <T = undefined>( 
                          method :string,
                          url    : string,
                          data  ?: T ,
                          msg    : string|null=null) =>
  {
    let success  = false;
    let message  = "An error has occurred.";
    let response = null;

    try{
      response = await axiosClient({method, url, data});

      if(   method === "POST"
         || method === "PUT"
         || method === "PATCH"
         || method === "DELETE" ){

        if(response?.data?.id || response?.data?.success) success = true;
      }
      else if(method === "GET"){
        //Validate if data structure is correct.
        //Data may come in either of these two structures:
        const data = response?.data?.data ?? response?.data;

        //Object type validation is useful
        //when trying to fetch a single register.
        if(Array.isArray(data) || typeof data === "object") success = true;
      }

    } catch (error) {

      if (axios.isAxiosError(error)) {
        console.log(error);

        message = error.response?.status === 422 || error.response?.status === 401
                  ? error.response?.data?.message
                  : "Something went wrong.";
      }

      throw error;
    } finally{

      if(success && msg) toast.success(msg)
      else if(!success)  toast.error(message);
    }

    return { success, message, response };
  }
  return { request };
}