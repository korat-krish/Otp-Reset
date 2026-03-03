import {useState , useEffect} from 'react';

const Timer = () => {
    
    const [time ,setTime] = useState(30);

    useEffect(() => {
        const interval = setInterval (() => {
            if(time != 0){
                setTime(prev => prev - 1);
            }
        }, 1000);

        return () => clearInterval(interval);
    },[time]);

    return (
        <section>
            <div>
                <h1>OTP Reset</h1>
                {/* <input type="text"  /> */}
            </div>
            <h2>Resend Otp In⌛ 00 : {time}  </h2>
            
            <div>
                <button {...time !=0 ? {disabled:true} : {disabled:false}} onClick={() => setTime(30)}>
                    Resend Otp
                </button>
            </div>
        </section>
    );
}

export default Timer;