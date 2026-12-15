import CHeader from "../compnents/cheader"
import user from "../resources/user.png"
import send from "../resources/send_16682202.png"
import { useLocation } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import { jwtService } from "../logic/jwt"


function CchatPage(){

    const location = useLocation()
    const booking = location.state.booking
    const [userProfile, setUserProfile] = useState()
    const textArea = useRef()
    const jwt = new jwtService()
    const [chats, setChats] = useState()
    const navigate = useNavigate()

    console.log(booking)

    useEffect(() => {

        fetch("/api/auth/getuserbyid", {

            method: "POST",
            headers: {

                "Content-Type": "application/json",
                auth: localStorage.getItem("jwt")

            },
            body: JSON.stringify({

                userId: booking.photographerid

            })

        }).then(response => response.json()).then(async data => {

            if (!data.success) {

                if (data.internalCode == 401) {

                    let result = await jwt.requestJwt()
                    if (result) {

                        fetch("/api/auth/getuserbyid", {

                            method: "POST",
                            headers: {

                                "Content-Type": "application/json",
                                auth: localStorage.getItem("jwt")

                            },
                            body: JSON.stringify({

                                userId: booking.photographerid

                            })

                        }).then(res => res.json()).then(d => {

                            if (d.success) {

                                console.log(d.data)
                                setUserProfile(d.data)

                            }
                            else {

                                console.log("error")

                            }

                        })

                    }

                } else {

                    console.log("error")

                }

            } else {

                console.log(data.data)
                setUserProfile(data.data)

            }

        })


    }, [])

    useEffect(() => {

        fetch("/api/chat/getchats", {

            method: "POST",
            headers: {

                "Content-Type": "application/json",
                auth: localStorage.getItem("jwt")

            },
            body: JSON.stringify({

                bookingId: booking.slotid

            })

        }).then(response => response.json()).then(async data => {

            if (!data.success) {

                if (data.internalCode == 401) {

                    let result = await jwt.requestJwt()
                    if (result) {

                        fetch("/api/chat/getchats", {

                            method: "POST",
                            headers: {

                                "Content-Type": "application/json",
                                auth: localStorage.getItem("jwt")

                            },
                            body: JSON.stringify({

                                bookingId: booking.slotid

                            })

                        }).then(res => res.json()).then(d => {

                            if (d.success) {

                                setChats(d.data)
                                console.log(d.data)

                            } else {

                                console.log(error)

                            }

                        })

                    }
                } else {

                    console.log("error")

                }
            }
            else {

                setChats(data.data)
                console.log(data.data)

            }

        })

    }, [])


    useEffect(() => {

        const interval = setInterval(() => {

            fetch("/api/chat/getchats", {

                method: "POST",
                headers: {

                    "Content-Type": "application/json",
                    auth: localStorage.getItem("jwt")

                },
                body: JSON.stringify({

                    bookingId: booking.slotid

                })

            }).then(response => response.json()).then(async data => {

                if (!data.success) {

                    if (data.internalCode == 401) {

                        let result = await jwt.requestJwt()
                        if (result) {

                            fetch("/api/chat/getchats", {

                                method: "POST",
                                headers: {

                                    "Content-Type": "application/json",
                                    auth: localStorage.getItem("jwt")

                                },
                                body: JSON.stringify({

                                    bookingId: booking.slotid

                                })

                            }).then(res => res.json()).then(d => {

                                if (d.success) {

                                    setChats(d.data)
                                    console.log(d.data)

                                } else {

                                    console.log(error)

                                }

                            })

                        }
                    } else {

                        console.log("error")

                    }
                }
                else {

                    setChats(data.data)
                    console.log(data.data)

                }

            })


        }, 2000)

        return () => clearInterval(interval)

    }, [])

    function sendChat() {


        let text = textArea.current.value

        if (text == "") {

            return

        }

        textArea.current.value = ""

        fetch("/api/chat/addchat", {

            method: "POST",
            headers: {

                "Content-Type": "application/json",
                auth: localStorage.getItem("jwt")

            },
            body: JSON.stringify({

                chatid: 0,
                chatmessage: text,
                timesent: 0,
                bookingid: booking.slotid,
                userid: jwt.decodeUserId()

            })

        }).then(response => response.json()).then(async data => {

            if (!data.success) {

                if (data.internalCode == 401) {

                    let result = await jwt.requestJwt()
                    if (result) {

                        fetch("/api/chat/addchat", {

                            method: "POST",
                            headers: {

                                "Content-Type": "application/json",
                                auth: localStorage.getItem("jwt")

                            },
                            body: JSON.stringify({

                                chatid: 0,
                                chatmessage: text,
                                timesent: 0,
                                bookingid: booking.slotid,
                                userid: jwt.decodeUserId

                            })

                        }).then(res => res.json()).then(d => {

                            if (d.success) {

                                console.log(d.data)
                                setChats(d.data)

                            } else {

                                console.log("error")

                            }

                        })

                    }

                } else {

                    console.log("error")

                }

            } else {

                console.log(data.data)

            }

        })

    }

    function formatDate(timestamp) {

        let date = new Date(timestamp)

        return date.toLocaleString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).replace(",", "")

    }

    return (

        <div className="
        
            w-screen
            h-screen
            overflow-hidden
        
        ">
            <CHeader active={"Bookings"} />
            <div className="
                
                    flex
                    border
                    border-neutral-300
                    w-7/10
                    h-[80vh]
                    shadow-[0_0px_10px_rgba(0,0,0,0.25)]
                    flex-col
                    items-center
                    rounded-md
                    mt-10
                    justify-self-center
                

            ">
                <div className="
                
                    border-b-2
                    w-full
                    border-neutral-200
                    h-35
                    flex
                    items-center
                
                ">
                    <img className="

                        bg-blue-300
                        rounded-full
                        ml-7
                        h-15
                        

                    " src={user} />
                    <div>
                        <p className="
                        
                            text-[2vh]
                            ml-5
                            font-semibold
                            tracking-wider
                        
                        ">{userProfile?.firstname} {userProfile?.lastname}</p>
                        <p className="
                        
                            ml-5

                        ">booking: {booking.dateofshoot.split("-").reverse().join("-")}</p>
                    </div>
                    <div className="
                    
                        flex-1
                        items-start
                        h-full
                        justify-end
                        flex
                    
                    ">
                        <button onClick={() => {navigate(-1)}} className="
                     
                            mr-2
                            mt-2
                            rounded-2xl
                            w-15
                            h-7
                            flex
                            items-center
                            justify-center
                            border
                            border-neutral-200

                            hover:border-neutral-400
                            active:border-neutral-200
                        
                        ">Back</button>
                    </div>
                </div>
                <div className="
                
                    w-full
                    h-full
                    p-5
                    overflow-y-scroll
                    flex
                    flex-col
                    [&::-webkit-scrollbar]:hidden
                    [-ms-overflow-style:none]
                    scrollbar-width:none
                    gap-5
                ">

                    {chats?.map((chat) => (

                        <div className={`
            
                            flex
                            justify-between
                            flex-col
                            w-4/10
                           
                            shrink-0
                            border
                            border-neutral-300
                            ${chat.userid == jwt.decodeUserId() ? "self-end rounded-l-2xl pl-3" : "rounded-r-2xl pl-3"}

                        `}>
                            <p>{chat.chatmessage}</p>
                            <p className="
                            
                                text-neutral-500
                                font-light
                            
                            ">{formatDate(chat.timesent)}</p>
                        </div>

                    ))}
                </div>
                <div className="
                
                    h-60
                    flex
                    items-center
                    w-full
                    pl-5
                    border-t
                    border-neutral-300
                    pt-3
                    
                ">
                    <textarea ref={textArea} placeholder="Type message" className="

                        
                        border
                        border-neutral-500
                        rounded-2xl
                        h-9/10
                        flex-10
                        resize-none
                        p-2
                        focus:outline-0
                        hover:border-neutral-600
                        focus:border-neutral-600

                    "/>
                    <div className="
                    
                        flex-1
                        flex
                        items-center
                        justify-center
                        h-full
                        pr-2
                    
                    ">
                        <button onClick={sendChat} className="

                            
                            border-neutral-500
                            border-2
                            rounded-full
                            w-[10vh]
                            h-[10vh]
                            flex
                            items-center
                            justify-center
                            hover:border-neutral-700
                            active:border-neutral-500
                        
                        ">
                            <img className="
                            
                                ml-3
                                p-5
                                opacity-70
                                w-full
                                h-full


                            
                            " src={send} />
                        </button>
                    </div>
                </div>
            </div>
        </div>

    )


}

export default CchatPage

