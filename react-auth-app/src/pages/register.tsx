export default function register() {
    return (
        <>
            <form className="space-y-6 mt-4 max-w-md mx-auto border border-gray-300 rounded-2xl p-3 ">
                <h1 className="font-bold text-2xl text-center">Register</h1>
                <div className="grid gap-2">

                <label htmlFor="username">username:</label>
                <input type="text" name="username" id="username"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter username"/>
                
                <label htmlFor="email">email:</label>
                <input type="email" name="email" id="email"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter email"/>

                <label htmlFor="password">password:</label>
                <input type="password" name="password" id="password"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter password"/>

                <label htmlFor="confirmpassword">confirmpassword:</label>
                <input type="password" name="confirmpassword" id="confirmpassword"
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2 mb-2"
                placeholder="Enter confirmpassword"/>

                <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-2xl  ">
                    register
                </button>
                <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500 text-sm">Or sign up with </span>
                <div className="flex-grow border-t border-gray-300"></div>

                </div>
                <p>Have account? <a href="">Login</a></p>
                </div>
            </form>
        </>
    )
}