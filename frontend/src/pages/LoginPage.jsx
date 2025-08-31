
import React, { useState } from 'react'
import { ShipWheelIcon } from 'lucide-react';
import { Link } from 'react-router';
import useLogin from '../hooks/useLogin';

const LoginPage = () => {

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });



  const { loginMutation, isPending, error } = useLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation(loginData);
  }
  return (
    <div className='h-screen flex items-center justify-center p-4 sm:p-6 md:p-8' data-theme="forest">
      <div className='border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100
      rounded-xl shadow-lg overflow-hidden'>
        {/* LOGIN FORM SECTION */}
        <div className='w-full lg:w-1/2 p-4 sm:p-8 flex flex-col'>
          {/* LOGO */}
          <div className='mb-4 flex items-center justify-start gap-2'>
            <ShipWheelIcon className='size-9 text-primary' />
            <span className='text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r
            from-primary to-secondary tracking-wider'>Trò Chuyện</span>
          </div>

          {/* ERROR MESSAGE IF ANY */}
          {error && (
            <div className='alert alert-error mb-4'>
              <span>{error.response.data.message}</span>
            </div>
          )}
          <div className='w-full'>
            <form onSubmit={handleLogin}>
              <div className='space-y-4'>
                <div>
                  <h2 className='text-xl font-semibold'>Create an Account</h2>
                </div>
                <div className='space-y-3'>

                  {/* EMAIL */}
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input type="email"
                      placeholder='luubaoquoc@gmail.com'
                      className='input input-bordered w-full'
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      required
                    />
                  </div>
                  {/* PASSWORD */}
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text">Password</span>
                    </label>
                    <input type="password"
                      placeholder='*********'
                      className='input input-bordered w-full'
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <button className='btn btn-primary w-full'>
                  {isPending ? (
                    <>
                      <span className='loading loading-spinner loading-xs'>Loading...</span>
                    </>
                  ) : ("Login")}
                </button>
                <div className='text-center mt-4'>
                  <p className='text-sm'>
                    Don't have an account?{" "}
                    <Link to="/register" className='text-primary hover:underline'>
                      Register
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
        {/* REGISTER FORM - RIGHT SIDE */}
        <div className='hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center'>
          <div className='max-w-md p-8'>
            <img src="/Video-call.png" alt="" className='aspect-square max-w-sm' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
