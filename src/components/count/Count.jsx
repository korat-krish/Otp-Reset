import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("krish")
    const [visible, setVisible] = useState(false);
    const [color , setColor] = useState("red");
    const [status , setStatus] = useState ("Login");
    return (
        <div>
            <h2>
                Count : {count}
            </h2>
            <h1>
                Name : {name}
            </h1>
            <button onClick={() => count > 0 && setCount(count - 1)}>-</button>
            <button onClick={() => count < 10 && setCount(count + 1)}>+</button>
            {/* <button onClick={() => setVisible(visible === "Show" ? "Hide" : "Show")}>{visible}</button> */}

            <button onClick={() => setName("Korat")}>Change Name</button>


            <button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"} </button>
            <button onClick={()=> setColor("blue")}>Change Color</button>
            {
                visible && <p  style={{backgroundColor:color}}> Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, delectus, vel debitis nulla accusantium soluta reiciendis autem perspiciatis doloribus quas quia a in optio dolores obcaecati rerum aut veritatis vitae! Provident ipsa labore consequatur eius? Tenetur est inventore atque facere, incidunt repellat maxime veritatis doloremque, quo sint exercitationem labore corrupti!</p>
            } 

            <h1 style={{fontSize : "20px"}}>
                ❤️ {count}  
            </h1>
            <button onClick={() => count < 10 && setCount(count + 1)}>+</button>

            {
                count===10 && <p >Popular Post 🔥</p>
            }

        </div>
    );
}

export default Counter;