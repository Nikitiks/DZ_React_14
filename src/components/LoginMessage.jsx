
export default function LoginMessage({isLoggedIn}){
    return(
        <div>
            {isLoggedIn ? <p>Welcome back!</p> : <p>Please login.</p>}
        </div>
    );
}