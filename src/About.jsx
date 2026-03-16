// import {useState} from "react"
// const About = () => {
//     const [userName, setUserName] = useState("")
//     const getuserName=(e)=>{
//         setUserName(e.target.value)
//     }
//     return(
//         <div>
//             <h1>Form Events</h1>
//             <section>
//                 <h2>Hello,{userName}</h2>
//                 <input type="text" onChange={getuserName}/>
//                 <button>Submit</button>
//             </section>

//         </div>

//     )
// }

// export default About

// import {useState} from "react"
// const About = () => {
//     const [userName, setUserName] = useState("")
//     const [newUsername, setNewUsername] = useState()
//     const getuserName=(e)=>{
//         setUserName(e.target.value)
//     }
//     const handleSubmit = ()=>{
//         setNewUsername(userName)
//     }
//     return(
//         <div>
//             <h1>Form Events</h1>
//             <section>
//                 <h2>Hello,{newUsername}</h2>
//                 <input type="text" onChange={getuserName}/>
//                 <button onClick={handleSubmit}>Submit</button>
//             </section>

//         </div>

//     )
// }

// export default About

import {useState} from "react"
const About = () => {
    const [userName, setUserName] = useState("")
    const [newUsername, setNewUsername] = useState()
    const getuserName=(e)=>{
        setUserName(e.target.value)
    }
    const handleSubmit = (e)=>{
        e.preventDefault();
        setNewUsername(userName);
        setUserName("");
    }
    return(
        <div>
            <h1>Form Events</h1>
            <section>
                <form onSubmit={handleSubmit}>
                    <h2>Hello,{newUsername}</h2>
                    <input type="text" value={userName} onChange={getuserName}/>
                    <button type="submit">Submit</button>
                </form>
            </section>

        </div>

    )
}

export default About