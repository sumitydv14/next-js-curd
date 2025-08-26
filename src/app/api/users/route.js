import {  NextResponse } from "next/server";
import { users } from "../../../lib/db";

export const GET = async (req, res) => {
  try {
    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json({message: 'Error', error}, {status: 500})
  }

}

export const POST = async (req, res) => {
    const { name }  = await req.json();
    try{
       const newData = {name};
        newData.id = users.length + 1;
        users.push(newData);
        return NextResponse.json(newData);
    }catch (error) {
        return NextResponse.json({message: 'Error', error}, {status: 500})
    }
}