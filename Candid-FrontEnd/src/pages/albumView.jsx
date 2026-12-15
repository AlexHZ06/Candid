import CHeader from "../compnents/cheader"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { jwtService } from "../logic/jwt"
import { useParams } from "react-router-dom"
import Masonry from "react-masonry-css"
import { useLocation } from "react-router-dom"


function AlbumView() {

    const tokenService = new jwtService()
    const [albums, setAlbums] = useState([])
    const { albumId } = useParams()
    const {albumName} = useParams()
    const [images, setImages] = useState([])
    const {userid} = useParams() 
    const navigate = useNavigate()
    const location = useLocation()
    const profile = location.state.profile

    useEffect(() => {


        fetch("/api/album/getallalbums", {

            method:"POST",
            headers:{

                "Content-Type": "application/json",
                auth: localStorage.getItem("jwt")

            },
            body:JSON.stringify({

                userId:userid

            })

        }).then(response => response.json()).then(data => {

            setAlbums(data.data)
            console.log(data.data)

        })

        fetch("/api/album/getphotos",{

            method:"POST",
            headers:{
                
                "Content-Type": "application/json",
                auth:localStorage.getItem("jwt")

            },
            body:JSON.stringify({

                albumId:albumId

            })

        }).then(response => response.json()).then(data =>{

            setImages(data.data)

        })

    }, [albumId])

    return (

        <div>
            <CHeader active="Search" />
            <div className="
            
                flex
                flex-row
                h-[calc(100vh-3.75rem)]
                w-full

            
            ">

                <div className="
                
                    flex
                    flex-col
                    border-r-2
                    border-neutral-200
                    h-full
                    relative
                    w-[15vh]
                    items-center
                    pt-3

                    xl:w-[30vh]
                    
                    2xl:w-[23vh]
                    
                
                ">

                    <div className="
                    
                        flex
                        flex-col
                        gap-3
                        text-neutral-500

                        h-6/10
                        
                        shrink-0
                        overflow-y-auto

                        w-[30vh]
                        

                        2xl:w-[20vh]
                        2xl:pr-2
                    
                    ">

                        <p className="
                        
                            font-bold
                            text-black
                            pl-2
                        
                        ">Albums</p>
                        {albums.map(album => (

                            <button onClick={() => {

                                navigate(`/albumview/${album.albumid}/${album.albumname}/${userid}`, {

                                    state:{

                                        profile:profile

                                    }

                                })

                            }} key={album.albumid} className={`
                                
                                ml-5
                                hover:text-black
                                active:text-neutral-
                                text-left
                                ${album.albumid === Number(albumId) ? "text-black font-semibold" : ""}
                            
                            `}>{album.albumname}</button>

                        ))}
                    </div>
                    <div className="
                    
                        
                        flex
                        flex-col
                        justify-end
                        gap-5
                        h-3/10
                        mt-10

                        xl:mt-5

                        2xl:mt-10
                    
                    ">
                        <button onClick={()=>{navigate(`/photographeruser/${userid}`, {

                            state:{

                                profile:profile

                            }


                        })}} className="
                        
                            bg-neutral-900
                            text-white
                            rounded-xl
                            w-[10vh]
                            h-8.75
                            flex
                            items-center
                            justify-center
                             hover:bg-black
      
                            transition
                            duration-100

                            shadow-[0_0px_10px_rgba(0,0,0,0.25)]

                            active:bg-white
                            active:text-black

                            xl:w-[20vh]

                            2xl:w-[10vh]
                        
                        ">back</button>

                    </div>

                </div>
                <div className="
                
                    flex
                    w-full
                    justify-center
                    items-center
                    flex-col

                ">
                    <p className="
                    
                        mb-2
                        text-2xl
                    
                    ">{albumName}</p>
                    <div className="

                       
                        w-[140vh]
                        h-9/10
                        flex
                        overflow-y-auto
                    
                    
                    ">
                        <Masonry
                            breakpointCols={{
                                default: 3,
                                1100: 3,
                                700: 2,
                                500: 1
                            }}
                            className="flex gap-4"
                            columnClassName="flex flex-col gap-4"
                        >
                            {images?.length > 0 ? (

                                images.map(image => (

                                    <img src={"/api" + image.thumbnailurl} className="

                                        m-1
                                        rounded-xl
                                        shadow-[0_0px_10px_rgba(0,0,0,0.10)]
                                    
                                    "/>

                                ))

                            ) : ""}
                        </Masonry>
                    </div>
                </div>

            </div>
        </div>

    )

}

export default AlbumView