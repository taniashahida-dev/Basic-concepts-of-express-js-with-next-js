import { use } from "react";


const UsersCard = ({promise}) => {
    const users = use(promise)
    console.log(users)
    return (
        <div className="grid grid-cols-3 gap-4">
            {
                users.map(user=><div key={user.id} className="p-3 border rounded-2xl"><h1>Name: {user.name}</h1>
                <p>Email: {user.email}</p></div>)
            }
        </div>
    );
};

export default UsersCard;