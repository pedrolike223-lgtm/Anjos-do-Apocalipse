import { useEffect } from "react"

export default function Cursor(){

    useEffect(()=>{

        const cursor = document.querySelector(
            ".custom-cursor"
        ) as HTMLElement

        const moveCursor = (e:MouseEvent)=>{

            cursor.style.left = e.clientX + "px"
            cursor.style.top = e.clientY + "px"

        }

        window.addEventListener("mousemove", moveCursor)

        return ()=>{

            window.removeEventListener(
                "mousemove",
                moveCursor
            )

        }

    },[])

    return(

        <div className="custom-cursor"></div>

    )

}