

const Eee = () => {
    const handleAddUSer = e=>{
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const users = {name,email}
        console.log(users)
        fetch('http://localhost:9000/userss',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(users)
        })
        .then(res =>res.json())
        .then(data=>{
            console.log(data)
        })
    }
    return (
        <div>
            <h1>Well come to our EEE </h1>
            <form onSubmit={handleAddUSer}>
                <input type="text" name="name" id="" /> <br />
                <input type="email" name="email" id="" /> <br />
                <input type="submit" value="Add User" />
            </form>
           
        </div>
    );
};

export default Eee;