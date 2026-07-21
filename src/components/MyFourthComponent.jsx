const MyFourthComponent = () => {
    // js code
    let age = 19
    let message = "i love programming"
    let name = "kagurani"
    let isMale = true
    let isStudent = true
    return(
        <div>
            <h1>Variables</h1>
            {/* bind your variables inside JSX and we bind them using curly braces */}
            <h2>{message} and i am {age} years old</h2>
            <h2>My name is {name}</h2>
            <h2>I am a {isMale ? "male" : "female"}</h2>
            <h2>I am a {isStudent ? "student" : "non-student"}</h2>
        </div>
    )
}
export default MyFourthComponent;