
import CHeader from "../compnents/cheader"
import SearchBar from "../compnents/searchBar"
import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { jwtService } from "../logic/jwt"
import Masonry from "react-masonry-css"
import happy from "../resources/Mood-Happy--Streamline-Sharp-Streamline-Material.png"
import sad from "../resources/Sentiment-Dissatisfied--Streamline-Sharp-Streamline-Material.png"

function ImageCard({ item, imageClick, interaction }) {

    const [hide, setHide] = useState(false)

    return(
        <div className={`
            relative
            mb-4
            overflow-hidden
            rounded-xl
            hover:shadow-[0_0px_10px_rgba(0,0,0,0.25)]
            ${hide == true ? "hidden": ""}
        `}>
            <button onClick={() => {

                imageClick(item.photos)
                setHide(true)

            }} className="
                block 
                w-full
            ">
                <img src={"/api" + item.photos.thumbnailurl} alt={item.photos.photoname} className="
                    block 
                    w-full 
                    h-auto 
                    rounded-xl
                "
                />
            </button>

            <div className="
                absolute
                bottom-2
                right-2
                flex
                gap-2
                z-10
            ">
                <button onClick={() => {

                    interaction("like", item.photos.photoid)
                    setHide(true)

                }} className="
                    bg-green-500
                    rounded-full
                    p-1
                    w-[4vh]
                    shadow-[0_0px_10px_rgba(0,0,0,0.25)]
                    hover:bg-green-600
                    active:bg-green-500
                    opacity-30
                    hover:opacity-100
                    active:opacity-30
                    duration-300
                ">
                    <img className="w-full h-full" src={happy} alt="Happy" />
                </button>

                <button onClick={() => {

                    interaction("dislike", item.photos.photoid)
                    setHide(true)

                }} className="
                    bg-red-500
                    rounded-full
                    p-1
                    w-[4vh]
                    shadow-[0_0px_10px_rgba(0,0,0,0.25)]
                    hover:bg-red-600
                    active:bg-red-500
                    opacity-30
                    hover:opacity-100
                    transition
                    active:opacity-30
                    duration-300
                ">
                    <img className="w-full h-full" src={sad} alt="Sad" />
                </button>
            </div>
        </div>
    )

}

function ImageSearch() {

    const location = useLocation()
    const profile = location.state?.profile ?? null
    const jwt = new jwtService()
    const [feed, setFeed] = useState([])
    const navigate = useNavigate()
    const searchBar = useRef()

    useEffect(() => {

        if(profile){
            getFeed()
        }

    }, [])

    function interaction(interaction, id){

        if(!profile) return

        const body = new FormData()
        body.append("photoId", id)
        body.append("interaction", interaction)
        body.append("id", profile.profileid)

        fetch("/api/reco/client/updatevector",{

            method: "POST",
            headers: {

                auth: localStorage.getItem("jwt")

            }, 
            body:body

        }).then(response => response.json()).then(async data => {

            if(!data.success){

                if(data.internalCode == 401){

                    let result = await jwt.requestJwt()
                    if(result){

                        fetch("/api/reco/client/updatevector",{

                            method: "POST",
                            headers: {

                                auth: localStorage.getItem("jwt")

                            }, 
                            body:body

                        }).then(res => res.json()).then(d => {

                            if(d.success){

                                console.log(d.data)

                            }
                            else{

                                console.log("error")

                            }

                        })

                    }

                }else{

                    console.log("error")

                }

            }else{

                console.log(data.data)

            }

        })

    }

    const [hidden, setHidden] = useState(true)

    function getFeed() {

        if(!profile || !searchBar.current) return

        fetch("/api/feed/client/getfeed", {

            method: "POST",
            headers: {

                "Content-Type": "application/json",
                auth: localStorage.getItem("jwt")

            },
            body: JSON.stringify({

                search: searchBar.current.value,
                category: profile.projectcatagory,
                userId: profile.userid,
                minPrice: -1,
                maxPrice: -1,
                radius: -1,
                profileId: profile.profileid

            })

        }).then(response => response.json()).then(async data => {

            if (!data.success) {

                if (data.internalCode == 401) {

                    let result = await jwt.requestJwt();
                    if (result) {

                        fetch("/api/feed/client/getfeed", {

                            method: "POST",
                            headers: {

                                "Content-Type": "application/json",
                                auth: localStorage.getItem("jwt")

                            },
                            body: JSON.stringify({

                                search: searchBar.current.value,
                                category: profile.projectcatagory,
                                userId: profile.userid,
                                minPrice: -1,
                                maxPrice: -1,
                                radius: -1,
                                profileId: profile.profileid

                            })

                        }).then(res => res.json()).then(d => {

                            if (!d.success) {

                                console.log("error")

                            }
                            else {

                                console.log(d)
                                setFeed(Array.isArray(d.data) ? d.data.flat() : [])

                            }

                        })

                    }

                } else {

                    console.log("error")

                }

            } else {

                console.log(data)
                setFeed(Array.isArray(data.data) ? data.data.flat() : [])

            }

        })

    }

    function filterPress() {

        if (hidden) {

            setHidden(false)

        }
        else {

            setHidden(true)

        }

    }

    function imageClick(photo) {

        navigate("/imagecard", {

            state: {

                photo,
                profile

            }

        })

    }

    return (

        <div className="
        
            relative
            flex
            flex-col
            items-center
        
        ">
            <div className="
            
                w-full
                flex
                items-center
                justify-center
                fixed
                z-99
                bg-white
                
            
            ">
                <CHeader active="Search" />
                <div className="
                
                    
                    absolute
                    top-0
                    mt-2.5
                
                ">
                    <div className="
                    
                        flex
                        gap-2
                        justify-center
                        items-center
                        flex-col
                        

                    ">
                        <div className="

                        flex 
                        gap-2
                        mb-3
                        items-center

                    ">
                            <input ref={searchBar} placeholder="What are we looking for ?" type="text" className="
                        
                            border-2
                            border-neutral-300
                            rounded-4xl
                            pl-2



                            w-[50vh]
                            h-[6vh]

                            2xl:w-[30vh]
                            2xl:h-[4vh]

                            hover:border-neutral-400
                            active:border-neutral-500
                            hover:shadow-[0_0_10px_rgba(0,0,0,0.25)]
                            focus:ring-0
                        
                        "/>
                            <button onClick={getFeed} className="
                        
                            2xl:h-[4vh]
                            2xl:w-[4vh]
                            h-[6vh]
                            w-[6vh]
                            border-2
                            border-neutral-300
                            rounded-4xl
                            p-2
                            hover:border-neutral-400
                            hover:shadow-[0_0_10px_rgba(0,0,0,0.25)]
                            active:border-black

                        ">
                                <img src="src/resources/Search--Streamline-Ultimate.png" />
                            </button>
                            <Link className="
                        
                            text-neutral-600
                            hover:text-black
                            active:text-neutral-600
                        
                        ">See Profile</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="
            
                w-full
                h-full
                overflow-y-auto
                [&::-webkit-scrollbar]:hidden
                [-ms-overflow-style:none]
                scrollbar-width:none
                p-10
                z-10
                mt-10
            
            ">
                <Masonry
                    columnClassName="
                        pl-4 
                        bg-clip-padding
                    "
                    breakpointCols={{
                        default: 3,
                        1100: 3,
                        700: 2,
                        500: 1
                    }}
                    className="
                    
                        flex 
                        w-full
                        -ml-4
                        gap-5

                    "
                >
                    {feed.map((item) => (

                        <ImageCard
                            key={item.photos.photoid}
                            item={item}
                            imageClick={imageClick}
                            interaction={interaction}
                        />

                    ))}
                </Masonry>
            </div>
        </div>

    )

}

export default ImageSearch
