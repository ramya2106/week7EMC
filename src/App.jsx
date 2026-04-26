import './App.css'
import StudentCard from './StudentCard'
function App() {
  const students = [
    {id:1, name:"Ramya", course:"React", age:29},
    {id:2, name:"Laya", course:"Node", age:5},
    {id:3, name:"Kavi", course:"Mongo", age:27},
    {id:4, name:"Kalai", course:"Express",age:26}
  ]
  return(
    <div className = "min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">Students List</h1>
      <div className = "grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {students.map((student)=>(
            <StudentCard key={student.id} name={student.name} course={student.course} age={student.age}/>
          ))}
      </div>
    </div>
  )
}

export default App
