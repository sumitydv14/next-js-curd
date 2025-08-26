import { NextResponse } from "next/server"
import { connectDB } from "../../../lib/mongodb"
import Contact from "../../../models/contact/contact";

export const POST = async (req, res) => {
    try {
      const { fullname, email, message } = await req.json()
      await connectDB();
      const newContact = await Contact.create({ fullname, email, message });

      return NextResponse.json(
        { success: true, data: newContact },
        { status: 201 }
      );
    } catch (err) {
        return NextResponse.json({message: 'something want wrong'})
    }
}