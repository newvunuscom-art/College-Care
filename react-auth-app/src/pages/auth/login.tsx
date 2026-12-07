import { Link } from 'react-router-dom';
export default function Login() {
    return (
        <>
         <form  className="space-y-6 mt-4 max-w-md mx-auto border border-gray-300 rounded-2xl p-3 ">
                <h1 className="font-bold text-2xl text-center">Register</h1>
                <div className="grid gap-2">

               
                
                <label htmlFor="email">Email:</label>
                <input type="email" name="email" id="email"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter Email"/>

                <label htmlFor="password">Password:</label>
                <input type="password" name="password" id="password"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2 mb-3"
                placeholder="Enter Password"/>

                <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-2xl">
                    Login
                </button>
                <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500 text-sm">Or sign up with </span>
                <div className="flex-grow border-t border-gray-300"></div>

                </div>
                <p>Don't Have account? <Link to="/auth/register" className="underline text-blue-600">Register</Link></p>
                </div>
            </form>
        </>
    );
}

