import {useState,useEffect} from "react"

 function skeleton(){
const[loading,setloading]=useState(true)
const [data, setData] = useState<{name: string, age: number, gender: string} | null>(null)
useEffect(()=>{
    const Timer=setTimeout(()=>{
        setloading(false)
        setData({ name:"Mahi",age:21,gender:"female"})
    },2000)
    return ()=>clearTimeout(Timer)  
},[])

return (
  <div className="p-8">
    {loading ? (
      <div>
        <div className="bg-gray-300 animate-pulse rounded h-4 w-48 mb-3"></div>
        <div className="bg-gray-300 animate-pulse rounded h-4 w-36 mb-3"></div>
        <div className="bg-gray-300 animate-pulse rounded h-4 w-24"></div>
      </div>
    ) : (
      <div>
        <p>Name: {data?.name}</p>
        <p>Age: {data?.age}</p>
        <p>Gender: {data?.gender}</p>
      </div>
    )}
  </div>
) 
}
export default skeleton
 





