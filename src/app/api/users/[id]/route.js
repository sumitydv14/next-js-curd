import { users } from "@/lib/db"
import { NextResponse } from "next/server"

export const GET  = async (req, {params}) => {
    
   try{
     const {id} = params;
     const singleData = users.filter((user) => user.id.toString() === id)
     if(singleData.length === 0) {
       return NextResponse.json({message: 'No Data found'})
     }
     return NextResponse.json({message: 'ok', singleData})
   }catch(err) {
    return NextResponse.json({message: 'Error'. err}, {status: 500})
   }
}


export const DELETE = async (req, {params}) => {
   try {
     const {id} = params;
     const index = users.findIndex((user) => user.id.toString() === id)
     
     if(index === -1) {
       return NextResponse.json({message: 'No Data fount'}, {status:404})
     }
     const deleteUser = users.slice(index,1)[0]

     return NextResponse.json({message: 'ok', deleteUser})
   } catch(err) {
     return NextResponse.json({message: 'Error' . err}, {status:500})
   }
}

export const PATCH = async (req, {params}) => {

  try{
     const {id} = params;
     const body = await req.json();

     const user = users.find((user) => user.id.toString() === id);
     if(!user) {
      return NextResponse.json({message: "User not found"}, {status: 404})
     }
     Object.assign(user, { ...body, id: user.id })
     return NextResponse.json(user, { status: 200 })
  } catch (err) {
     return NextResponse.json({message: 'Internal Server Error' , error: err}, {status: 500})
  }
}