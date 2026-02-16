"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";


const LoginHeader = () => {
    const usepath = usePathname(); 
    return (
            <>
                {usepath !== "/login/teacherlogin" ?   
                    <ul className="flex bg-amber-700 gap-6 justify-center">
                    <li>
                        <Link href= "/login" >Main Login</Link>
                       
                    </li>
                    <li>
                        <Link href= "/login/studentlogin" >Student Login</Link>
                    </li>
                    <li>
                        <Link href= "/login/teacherlogin" >Teachers Login</Link>
                    </li>
                </ul> : null }
                
            </>
    )
}

export default LoginHeader