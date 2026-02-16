import LoginHeader from "../components/LoginHeader"


const LoginLayout = ({children}) => {
    return (
        <div>
            <LoginHeader/>
            {children}
        </div>
    )
}

export default LoginLayout