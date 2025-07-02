"use client"
import { signOut, useSession } from 'next-auth/react'
import React, { useEffect } from 'react'
import Image from "next/image";
import { toast, Toaster } from 'sonner';
import { Loader } from 'lucide-react';
import Navbar from './navbar';
const Dashboard = () => {
    const { data: session, status } = useSession();
    useEffect(() => {
        if (status === "authenticated" && window.sessionStorage.getItem("login-toast") !== "shown") {
            toast.success("Siz tizimga kirdingiz!");
            window.sessionStorage.setItem("login-toast", "shown");
        }
    }, [status]);

    if (status === "loading") {
        return (
            <div>
                <Toaster position='top-right' richColors />
                <p className='text-center text-2xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'><Loader size={40} className='animate-spin  text-blue-500' /></p>
            </div>
        );
    }

    if (status === "unauthenticated") {
        return (
            <div>
                <Toaster position='top-right' richColors />
                <p className='text-center text-2xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Siz tizimga kirmagansiz. <br /><br />
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className='bg-greey-500 text-black border-2 border-greey-500 font-medium text-sm px-3 py-1 rounded-md'
                    >LOGIN</button></p>

            </div>
        );
    }

    return (
        <div>
            <Toaster position='top-right' richColors />
            <Navbar />
            <div className="max-w-md mx-auto mt-40 p-4 border rounded shadow bg-blue-300 border-blue-900">
                <h1 className="text-xl font-bold mb-4">Foydalanuvchi profili</h1>
                <Image
                    src={session?.user?.image || "/user.png"}
                    alt="Rasmi"
                    width={96}
                    height={96}
                    priority  
                    className="w-24 h-24 rounded-full border  border-blue-900 mb-4"
                />
                <p><strong>Username:</strong> {session?.user?.name}</p>
                <p><strong>Email:</strong> {session?.user?.email}</p>
            </div>
        </div>
    );
}

export default Dashboard