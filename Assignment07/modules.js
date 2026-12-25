const db = require("./db")

// 1. Get all modules
async function getAllModules(){
    try{
        const sql = "select * from modules"
        const [rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 2. Get module by ID
async function getModuleById(moduleId){
    try{
        const sql = "select * from modules where id=?"
        const [rows] = await db.execute(sql,[moduleId])
        return rows[0] || null
    }catch(err){
        console.log("error:",err.message)
    }
}


// 3. Get modules by course ID
async function getModulesByCourse(courseId){
    try{
        const sql = "select * from modules where course_id=?"
        const [rows] = await db.execute(sql,[courseId])
        return rows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 4. Create module
async function createModule(courseId,moduleName,description,plannedHours){
    try{
        const sql = "insert into modules(course_id,module_name,description,planned_hours) values(?,?,?,?)"
        const [result] = await db.execute(sql,[courseId,moduleName,description,plannedHours])
        return result.insertId
    }catch(err){
        console.log("error:",err.message)
    }
}


// 5. Update module
async function updateModule(moduleId,moduleName,description,plannedHours){
    try{
        const sql = "update modules set module_name=?,description=?,planned_hours=? where id=?"
        const [result] = await db.execute(sql,[moduleName,description,plannedHours,moduleId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 6. Update module status
async function updateModuleStatus(moduleId,status){
    try{
        const sql = "update modules set status=? where id=?"
        const [result] = await db.execute(sql,[status,moduleId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 7. Delete module
async function deleteModule(moduleId){
    try{
        const sql = "delete from modules where id=?"
        const [result] = await db.execute(sql,[moduleId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}



async function main(){
    try{

        // 1. Get all modules
        const result = await getAllModules()


        // 2. Get module by ID
        // const moduleId = 1
        // const result = await getModuleById(moduleId)


        // 3. Get modules by course ID
        // const courseId = 1
        // const result = await getModulesByCourse(courseId)


        // 4. Create module
        // const [courseId,moduleName,description,plannedHours] = [1,"JavaScript","JavaScript Basics",20]
        // const result = await createModule(courseId,moduleName,description,plannedHours)


        // 5. Update module
        // const [moduleId,moduleName,description,plannedHours] = [1,"Advanced JavaScript","Async Await",25]
        // const result = await updateModule(moduleId,moduleName,description,plannedHours)


        // 6. Update module status
        // const [moduleId,status] = [1,"inactive"]
        // const result = await updateModuleStatus(moduleId,status)


        // 7. Delete module (use a test record only)
        // const moduleId = 1
        // const result = await deleteModule(moduleId)


        console.log(result)

    }catch(err){
        console.log(err)
    }finally{
        await db.end()
    }
}

main()