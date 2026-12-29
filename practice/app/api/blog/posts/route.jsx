import { NextResponse } from 'next/server'

export async function GET(request){

const response=await fetch("https://jsonplaceholder.typicode.com/posts",{
    headers:{
        'content-Type':'applicatio/json',

    }

})
const posts=await response.json()
console.log(posts)
    return NextResponse.json({"Data":posts})
}
