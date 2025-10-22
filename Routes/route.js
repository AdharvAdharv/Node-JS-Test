import { Router } from 'express'
import blogSchema from '../Models/Schema.js';

const BlogRoutes=Router();

BlogRoutes.post("/createBlog" ,async (req,res) =>{

    try{
        const {title , content , author , catogory , date} = req.body ;
        console.log(title);
       
        if (!title || !content || !author || !catogory || !date){
            res.status(400).json({msg:"All fields are required"})
        }

        const createBlog= new blogSchema({
            title ,
            content ,
            author , 
            catogory ,
            createdAt:date
        })
        await createBlog.save()
        console.log("New Blog Created ")

        res.status(201).json({msg:"New Blog :",createBlog})


    }catch{
        console.error("Internal Server Error");
        res.status(500).json ({msg:"Internal Server Error"})
        
    }
})

BlogRoutes.get("/getBlog" ,async (req,res) =>{

    try{
        const blog= await blogSchema.find()
        res.json(blog);


    }catch{
        console.error("Internal Server Error");
        res.status(500).json ({msg:"Internal Server Error"})
        
    }
})

BlogRoutes.put("/editBlog" ,async (req,res) =>{

    try{
        const {title , content , author , catogory}= req.body
        
        if(!title || !content || !author || !catogory){
            res.status(404).json({msg:"Enter Blog Title"})
        }

        const result= blogSchema.get(title)
        console.log(result);

        if(!result){
              res.status(404).json({msg:"Blog not found"})
        }
        blogSchema.set(title , {title , content , author , catogory});
        console.log("Blog Updated");
      res.status(400).json({msg:'Blog Updated'})


        
       

    }catch{
        console.error("Internal Server Error");
        res.status(500).json ({msg:"Internal Server Error"})
        
    }
})

BlogRoutes.get("/deleteBlog" ,async (req,res) =>{

    try{
      const title =req.body;
      console.log(title);

      if(blogSchema.get(title)){
        blogSchema.delete(title)

        console.log('Blog deleted');
        console.log(title);
        res.status(201).send('Blog Deleted');
      }
      

    }catch{
        console.error("Internal Server Error");
        res.status(500).json ({msg:"Internal Server Error"})
        
    }
})

export { BlogRoutes};