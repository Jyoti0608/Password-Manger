import React, { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import 'react-toastify/dist/ReactToastify.css';


const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let request = await fetch("http://localhost:3000/")
        let passwords = await request.json()
        setPasswordArray(passwords)
        console.log(passwords)
    }

    useEffect(() => {
        getPasswords()
        let passwords = localStorage.getItem("passwords")
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])


    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast('Copy to Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
    }


    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("src/assets/eyecross.png")) {
            passwordRef.current.type = "password"
            ref.current.src = "src/assets/eyeIcon.png"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "src/assets/eyecross.png"
        }
    }
    const savePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

        const newPassword = { ...form, id: uuidv4() }

        // update UI
        setPasswordArray([...passwordArray, newPassword])

        // send to backend
        await fetch("http://localhost:3000/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPassword)
        })

        // clear form
        setform({ site: "", username: "", password: "" })

        toast('Password Saved', {
            position: "top-right",
            autoClose: 5000,
            theme: "light",
        });

    } else {
        toast("Length of Site, Username, Password must be more than 3.")
    }
}
    const deletePassword = async(id) => {
        console.log(" Deleting password with id: ", id)
        let c = confirm("Do you really want to Delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            let res =await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })
            toast('Password Deleted', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log(" editing password with id: ", id)
        setform({...passwordArray.filter(item => item.id === id)[0],id:id})
        setPasswordArray(passwordArray.filter(item=>item.id!==id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className='p-2 md:p-0 md:mycontainer min-h-[88.5vh] '>
                <h1 className='text-4xl text-font-bold text-center'><span className='text-green-700'>&lt;</span>
                    Pass
                    <span className='text-green-800'>OP/&gt;</span></h1>
                <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>
                <div className='text-black flex flex-col p-4 gap-8 items-center'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-green-500 p-4 py-1 w-full' type="text" name="site" id="site" />
                    <div className='flex flex-col md:flex-row w-full justify-between gap-8'>
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 p-4 py-1 w-full' type="text" name="username" id="username" />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 p-4 py-1 w-full' type="password" name="password" id="password" />
                            <span className='absolute right-0.75 top-1 cursor-pointer ' onClick={showPassword}><img ref={ref} className='p-1' width={26} src="src/assets/eyeIcon.png" alt="" /></span>
                        </div>

                    </div>
                    <button onClick={savePassword} className='flex justify-center item center bg-green-400 hover:bg-green-300 rounded-full px-2 py-2 w-fit gap-2'>
                        <lord-icon
                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover" >
                        </lord-icon>
                        save Passaword</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Password to Show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className=' bg-green-800 text-white mb-2'>
                            <tr>
                                <th className='=py-2'>Site</th>
                                <th className='=py-2'>Username</th>
                                <th className='=py-2'>Password</th>
                                <th className='=py-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passwordArray.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td className="text-center w-30 py-2 border border-white">
                                            <div className='flex justify-center items-center'>
                                                <a href={item.site} target='_blank'>

                                                    <span>{item.site}</span>
                                                </a>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }} >
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-30 py-2 border border-white">
                                            <div className='flex justify-center items-center'>
                                                <span>{item.username}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }} >
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-30 py-2 border border-white">
                                            <div className='flex justify-center items-center'>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }} >
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-30 py-2 border border-white">
                                            <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/gwlusjdu.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer ' onClick={() => { deletePassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/skkahier.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}

                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
