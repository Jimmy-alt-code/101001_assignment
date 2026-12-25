const db = require("./db")

// 1. Get all courses
async function getAllCourses(){
    try{
        const sql = "select * from courses"
        const [rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 2. Get course by ID
async function getCourseById(courseId){
    try{
        const sql = "select * from courses where id=?"
        const [rows] = await db.execute(sql,[courseId])
        return rows[0] || null
    }catch(err){
        console.log("error:",err.message)
    }
}


// 3. Create course
async function createCourse(courseName,description,startDate,endDate,totalPlannedHours){
    try{
        const sql = "insert into courses(course_name,description,start_date,end_date,total_planned_hours) values(?,?,?,?,?)"
        const [result] = await db.execute(sql,[courseName,description,startDate,endDate,totalPlannedHours])
        return result.insertId
    }catch(err){
        console.log("error:",err.message)
    }
}


// 4. Update course
async function updateCourse(courseId,courseName,description,startDate,endDate,totalPlannedHours){
    try{
        const sql = "update courses set course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=? where id=?"
        const [result] = await db.execute(sql,[courseName,description,startDate,endDate,totalPlannedHours,courseId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 5. Update course status
async function updateCourseStatus(courseId,status){
    try{
        const sql = "update courses set status=? where id=?"
        const [result] = await db.execute(sql,[status,courseId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 6. Delete course
async function deleteCourse(courseId){
    try{
        const sql = "delete from courses where id=?"
        const [result] = await db.execute(sql,[courseId])
        return result.affectedRows
    }catch(err){
        console.log("error:",err.message)
    }
}


// 7. Get courses by status
async function getCoursesByStatus(status){
    try{
        const sql = "select * from courses where status=?"
        const [rows] = await db.execute(sql,[status])
        return rows
    }catch(err){
        console.log("error:",err.message)
    }
}



async function main(){
    try{

        // 1. Get all courses
        const result = await getAllCourses()


        // 2. Get course by ID
        // const courseId = 3
        // const result = await getCourseById(courseId)


        // 3. Create course
        // const [courseName,description,startDate,endDate,totalPlannedHours] = ["MERN Stack","Web Development","2027-01-01","2027-02-01",60]
        // const result = await createCourse(courseName,description,startDate,endDate,totalPlannedHours)


        // 4. Update course
        // const [courseId,courseName,description,startDate,endDate,totalPlannedHours] = [3,"Java","Java Programming","2027-01-01","2027-02-01",80]
        // const result = await updateCourse(courseId,courseName,description,startDate,endDate,totalPlannedHours)


        // 5. Update course status
        // const [courseId,status] = [3,"inactive"]
        // const result = await updateCourseStatus(courseId,status)


        // 6. Delete course (use a test record only)
        // const courseId = 3
        // const result = await deleteCourse(courseId)


        // 7. Get courses by status
        // const status = "active"
        // const result = await getCoursesByStatus(status)


        console.log(result)

    }catch(err){
        console.log("error:",err)
    }finally{
        await db.end()
    }
}

main()