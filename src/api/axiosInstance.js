import axios from 'axios';

//if you have token based authentication in your project ,then only you have to create this file. Otherwise you don't need to create this file. 
const axiosInstance=axios.create({
    baseURL:"http://localhost:5000/api"
});

axiosInstance.interceptors.request.use((config)=>{
     const token=localStorage.getItem("token");

     if(token){
        config.headers.Authorization=`Bearer ${token}`
     }
     return config;
})

export default axiosInstance;