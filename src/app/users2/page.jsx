import UsersCard from "@/components/UsersCard";
import { Suspense } from "react";



const getUsers=async()=>{
const res =await fetch('http://localhost:4000/users')
return res.json()
}
const Users2Page = async() => {
const promise = getUsers()
    return (
        <div>
            <h1>User-2 Page with suspense</h1>
<Suspense fallback= {<h2>Looding.........</h2>} >
    <UsersCard promise={promise}></UsersCard>
</Suspense>
        </div>
    );
};

export default Users2Page;