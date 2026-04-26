function StudentCard({name,course,age}){
    return(
        <div className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl">
            <h2 className="text-xl font-bold text-gray-800">{name}</h2>
            <p className="text-gray-600 mt-2">{course}</p>
            <p className="text-gray-600">{age}</p>
        </div>
    )
}
export default StudentCard