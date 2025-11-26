import React, { useState } from "react";
import Header from "../common/Header";
import { IoEyeSharp } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa6";

export default function Login() {

let [password,setPassword]=useState(false)

//by defalt password

  return (
    <div>
      <div className="container mx-auto p-8 flex">
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-4xl text-center mb-12 font-thin">Company</h1>
          <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
            <div className="p-8">
              <form
                method="POST"
                className=""
                action="#"
                onsubmit="return false;"
              >
                <div className="mb-5">
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-600"
                  >
                    Email
                  </label>
                  <input
                    type="text"
                    name="email"
                    className="block w-full p-3 rounded bg-gray-200 border border-transparent focus:outline-none"
                  />
                </div>
                <div className="mb-5">
                  <label
                    htmlFor="password"
                    className="block mb-2 text-sm font-medium text-gray-600"
                  >
                    Password
                  </label>
                  <div className="relative">
                  <input
                    // type="password"
                    //type attribute through control kiya
                    type= {password ? "text" : "password"}
                    name="password"
                    className="block w-full p-3 rounded bg-gray-200 border border-transparent focus:outline-none"
                  />
                  {/* button jab vi notmal button hota hai to o form ko submit nhi karta hai  
                  boolean value ko reverse sent karna tha esliye not laga diya*/}
                  <button onClick={()=>setPassword(!password)} type="button" className="absolute right-[-20px] bottom-[15px]">
                   {
                     password ? <FaRegEyeSlash />:<IoEyeSharp />
                   }
                    
                    </button>
                  </div>
                 
                  
                </div>
                <button className="w-full p-3 mt-4 bg-indigo-600 text-white rounded shadow">
                  Login
                </button>
              </form>
            </div>
            <div className="flex justify-between p-8 text-sm border-t border-gray-300 bg-gray-100">
              <a href="#" className="font-medium text-indigo-500">
                Create account
              </a>
              <a href="#" className="text-gray-600">
                Forgot password?
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
