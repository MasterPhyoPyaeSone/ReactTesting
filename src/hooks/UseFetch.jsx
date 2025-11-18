import { useEffect, useState } from "react"

function useFetch(url , method="GET"){
    let [data,setData] = useState(null);
    let [loading , setloading] = useState(false) // network change yan No throtting ko 3G change
    let [error, seterror]=useState(null)
    let [postData, setPostData]=useState(null)

    // console.log(data)

    useEffect (()=>{
        let abortController=new AbortController;
        let signal=abortController.signal;
        setloading(true);
        if(method==="POST"){
            console.log(postData)
        }
        fetch(url,{signal,method})
        .then(res => {
        //    console.log(res.ok)
        if(!res.ok){
            throw Error("Something wrong ...") // url ka error 
        }
        
        return  res.json();
        })
        .then(data=>{
            setData(data)
            seterror(null) //url true phan phit yin
            setloading(false);

        }).catch(e=>{
            seterror(e.message)
        })
    },[url]);
    return { setPostData, data , loading , error}; //obj return 
}


export default useFetch;