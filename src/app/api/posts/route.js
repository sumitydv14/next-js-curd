import { NextResponse } from "next/server";

const base_url = process.env.BASE_URL
console.log("base", base_url)

export const GET  = async () => {
    const res = await fetch(base_url)
    const posts = await res.json();
    return NextResponse.json(posts) 
}

export const POST = async (request) => {
    try{
        const { title, body, userId } = await request.json();

        const res = await fetch(base_url, {
            headers: {
                'Content-Type': 'application/json',
            },
            method:'POST',
            body: JSON.stringify({
                title,
                body,
                userId
            })
        })

        if( res.status === 201 ) {
            const newPost = await res.json()
            return NextResponse.json(newPost)
        } else {
            console.log("Post request is failed with status:", res.status)
            return NextResponse.error("Post request failed")
        }
    } catch(err) {
        console.error("Post request error", err)
         return NextResponse.error("Post request failed")
    }
}

export const PUT = async (request) => {
    const { id, title, body, userId } = await request.json();
    const res  = await fetch(`${base_url}/${id}`,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            id,
            userId,
            title,
            body
        })
    })
    if(res.status === 200){
        const updatePost = await res.json();
        return NextResponse.json(updatePost)
    } else {
        return NextResponse.json("PUT REQUEST FAILURE")
    }
}

export const DELETE  = async (request) => {
    try {
        const {id} = await request.json();
        const res = await fetch(`${base_url}/${id}`, {
          method: 'DELETE',
          headers: {
             'Content-Type': 'application/json'
          }
        })
    
        return NextResponse.json({message: 'Data Deleted'}, {res})
    } catch (err) {
        return NextResponse.json({message: `Error: ${err}`})
    }

}