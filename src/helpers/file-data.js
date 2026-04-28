import {readFile, writeFile} from 'fs/promises'
import {join} from 'node:path'
const fileName=join(process.cwd(), 'data/user.json')
export async function getData(){
    try{
        const users=await readFile(fileName, 'utf-8')
        return JSON.parse(users)
    }catch(err){
        console.error(`eror is on getdata ${ err.message}`)
    }
}
export async function setData(data){
try{
    await writeFile(fileName, JSON.stringify(data, null, 2))
}catch(err){
    console.error(`error is on setdata ${err.message}`)
}
}