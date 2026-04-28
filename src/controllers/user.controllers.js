import {getData, setData} from "../helpers/file-data.js";


class Usercontroller{
    async search(req,res){
        try{
            const users= await getData()
            res.status(200).json(users)
        }catch(error){
            console.error(`Error is on search : ${error.message}`)
        }
    }

}


export default new Usercontroller();








// const searchId=async(req, res)=>{
//     const id=+req.params.id
//     const users=await getData()
//     const user=users.find(el=>el?.id===id)
//     if(!user){
//         return res.status(404).json({
//             message:`not ${id} id`
//         })
//     }
//     return res.status(200).json(user)
// }

// const poster=async(req, res)=>{
//     const users=await getData()
//     const newUser={
//         id:users.length ? users.at(-1).id+1:1,
//         ...req.body
//     }
//     users.push(newUser)
//     await setData(users)
//     return res.status(201).json(newUser)
// }

// const putter=async(req, res)=>{
//     const id=+req.params.id
//     const users=await getData()
//     const index = users.findIndex(el=>el?.id===id)
//     if(index!=-1){
//         users[index]={
//             id, 
//             ...req.body
//         }
//         await setData(users)
//         return res.status(200).json({})
//     }
//     return res.status(404).json({})
// }

// const del=async(req, res)=>{
//      const id=req.params?.id
//     const users=await getData()
//     const index=users.findIndex(el=>el?.id===+id)
//     if(index!=-1){
//         users.splice(index,1)
//         await setData(users)
//         return res.status(200).json({})
//     }
//     return res.status(404).json({
//         message:`not found user ${id} id`
//     })
// }


// export {
//     search, searchId, poster,putter, del
// }



