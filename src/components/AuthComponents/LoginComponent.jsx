// import { AES, enc } from "crypto-js";

import { useForm } from "react-hook-form";
import { Label, Checkbox, Button } from "flowbite-react";
import { useLoginMutation } from "../../redux/feature/auth/auth";
import secureLocalStorage from "react-secure-storage";

export default function LoginComponent() {


  const {register, handleSubmit}  = useForm({
    defaultValues:{
      email: "",
      password: ''
    }
  })

  // calling rtk 
  const [loginSubmit, {data}] = useLoginMutation();

  function onSubmitting(values) {
        loginSubmit({
          loginForm: {
             email: values.email,
             password: values.password
          }
        })
 
  }

  if(!data){
     console.log("There are no data for user")
  }
  else{
       const accessTokenKey = "car_access_token";
       const refreshTokenKey = "car_refresh_token";
       secureLocalStorage.setItem(accessTokenKey, data?.access_token);
       sessionStorage.setItem(refreshTokenKey, data?.refresh_token);
       
  }

  // const decrypt = AES.decrypt("@secure.s.car_access_token","U2FsdGVkX18DYvEPu1imulZHwGYrhOPJu7xSewoFfa+qUIueJ2C4d/6nenROyYshRd/SqvMFBG07oOsN8rONllMiONhdi7G+ZNm8HTAxfbfQGqvsiGDAuo9VY4QH9CRt7vY0ZzJIbWWQT4o04InopMhn0LIns5A2EafGSba9GIbqmtruqkDUq0L5UknhFR/v2MWnOdzLXa/AuJ3y7EBPNfEcg2MpjtEDCuDVjqXUxQ0=").toString(enc.Utf8)
  // console.log("the descript of access: ", decrypt);

  return (
    <div className="w-full h-screen flex justify-center items-center">
        <form onSubmit={handleSubmit(onSubmitting)} className="flex max-w-md w-full rounded-xl p-20 flex-col gap-4 bg-gray-900 shadow-lg text-white">
      <div>
        <div className="mb-2 block">
          <Label htmlFor="email1" className="text-white">Your email</Label>
        </div>
        <input id="email1" type="email" className="p-2 rounded border w-full" placeholder="name@gmail.com" required {...register("email")} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="password1" className="text-white">Your password</Label>
        </div>
        <input id="password" type="password" placeholder="Enter password..." required {...register("password")} className="p-2 rounded border w-full" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="remember" />
        <Label htmlFor="remember" className="text-white">Remember me</Label>
      </div>
      <Button type="submit" className="text-white">Submit</Button>
    </form>
    </div>
  
  );
}
