const db  = require("./db")



async function getAllUsers(){
    try{
      const sql = "select * from users";
      const [rows] = await db.execute(sql);
      return rows;
    }catch(err){
            console.log("error:",err.message);

    }



}

async function getUserById(userId){
    try{
    const sql = "select * from users where id=?"
    const[rows] = await db.execute(sql,[userId])
    return rows;
    }catch(err){
        console.log("error:",err.message)
    }
}

async function getUsermail(email){
    try{
    const sql = "select * from users where email=?"
    const[rows] = await db.execute(sql,[email])
    return rows;
    }catch(err){
        console.log("error:",err.message)
    }
}


async function createUser(id,name,email,password,phone,designation,role,status){
    try{
    const sql = `insert into users values(?,?,?,?,?,?,?,?)` 
    const rows = await db.execute(sql,[id,name,email,password,phone,designation,role,status])
     return rows[0]
    }catch(err){
        console.log("error:",err.message)
    }
}

async function updateUser(userid,name){
    try{
     const sql = "update users set name=? where id=?"
     const [result] = await db.execute(sql,[name,userid])
     return result.affectedRows
    }catch(err){
           console.log("error:",err.message)
    }

}

async function deleteUser(userid){
    try{
        const sql = "delete from users where id=?"
        const [result] = await db.execute(sql,[userid])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}



async function main(){
try{
    //   const result = await getAllUsers();
    //   console.log(result)
// userId = 2
// const result = await getUserById(userId);


// const email = "rahul@gmail.com"
// const result = await getUsermail(email)

// const [id,name,email,password,phone,designation,role,status] = [18,"shubham","shu@gmai.com","13456",1233356798,"hflper","afmin","inactive"]
// const result = await createUser(id,name,email,password,phone,designation,role,status);

// const [userid,name] = [17,"parth"]
// const result = await updateUser(userid,name);

const userid = 4
const result = await deleteUser(userid)
console.log(result)
}catch(err){
    console.log(err)
}finally{
    await db.end();
}
}

main();




