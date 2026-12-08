import { NextResponse,NextRequest } from "next/server";
interface PostBody{
    name:string,
    age:number
}
async function POST(req:NextRequest) {

    const body = await(req.json()) as PostBody
    
}