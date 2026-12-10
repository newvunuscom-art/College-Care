import { useState } from "react"
import { Link } from 'react-router-dom';

export default function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [confirmpassword, setConfirmpassword] = useState('')

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
       console.log(username);
    }

    return (
        <>
            <form onSubmit={submit} className="space-y-6 mt-4 max-w-md mx-auto border border-gray-300 rounded-2xl p-3 ">
                <h1 className="font-bold text-2xl text-center text-[#6D28D9]">สมัครสมาชิก</h1>
                <div className="grid gap-2">

                <label htmlFor="firstname">ชื่อ:</label>
                <input type="text" name="firstname" id="firstname" value={username} onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder=" ชื่อ"/>

                <label htmlFor="lastname">นามสกุล:</label>
                <input type="text" name="lastname" id="lastname" value={username} onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="นามสกุล"/>
                
                <label htmlFor="email">อีเมล:</label>
                <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter Email"/>

                <label htmlFor="password">รหัสผ่าน:</label>
                <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2"
                placeholder="Enter Password"/>

                <label htmlFor="confirmpassword">ยืนยันรหัสผ่าน:</label>
                <input type="password" name="confirmpassword" id="confirmpassword" value={confirmpassword} onChange={(e) => setConfirmpassword(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-2 p-2 mb-2"
                placeholder="Enter Confirm password"/>

                <button type="submit" className="bg-[#6D28D9] hover:bg-[#a185ce] text-white font-bold py-2 px-4 rounded-2xl">
                    สมัครสมาชิก
                </button>
                <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500 text-sm">Or sign up with </span>
                <div className="flex-grow border-t border-gray-300"></div>

                </div>
                <p>มีบัญชีผู้ใช้แล้ว? <Link to="/auth/login" className="underline text-blue-600">ลงชื่อเข้าใช้</Link></p>
                </div>
            </form>
        </>
    );
}
