
import './App.css'


function App() {
  

  return (
    <>
     <div className= "w-[600px] h-[600px] border bg-gray-300">
        <div className='w-[500px] h-[500px]  bg-amber-200 flex flex-col justify-center items-center'>
           <div className='w-[100px] h-[100px]  bg-amber-900 fixed left-[550px] top-[550px]'></div>
           <div className='w-[100px] h-[100px]  bg-blue-400'></div>
           <div className='w-[100px] h-[100px]  bg-neutral-500'></div>
           <div className='w-[100px] h-[100px]  bg-indigo-800 absolute right-[100px] bottom-[100px]'>

           </div>
        </div>
     </div>
    </>
  )
}

export default App
