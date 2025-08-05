import React from 'react'

import { useEffect } from 'react';
import { ec as EC } from 'elliptic';
import SHA256 from 'crypto-js/sha256';
import { useState } from 'react';

const Home = () => {
    const ec = new EC('secp256k1');
    const [message, setMessage] = useState(null);
    const [hashedMsg, setHashedMsg] = useState(null)



    useEffect(() => {
        function handleHash(message) {
            if (message) {
                const msgHash = SHA256(message).toString();
                console.log(message)

                const hasedMsg = msgHash;

                console.log('Message Hash:', msgHash);
                setHashedMsg(hasedMsg)
                return hasedMsg
            }

        }

        handleHash(message)
    })






    return (
        <>
            <div className='h-screen mx-[90px] flex justify-center items-center' >
               <div>
                 <h2>Enter Message to Hash (SHA-256)</h2>
                <textarea
                    rows={4}
                    placeholder="Type your message here..."
                    value={message || ""}
                    onChange={e => setMessage(e.target.value)}
                    className='p-4 w-sm border border-white/30 rounded-3xl '
                />

                
                    <div className='w-sm p-4 flex flex-col items-center gap-2 my-6 '>
                        <strong>SHA-256 Hash:</strong>
                        <div className='w-full min-h-24 border rounded-2xl break-all p-4'>
                            {message && hashedMsg}
                        </div>
                    </div>
               </div>
                
            </div>
        </>
    )
}

export default Home