import React from "react"
import UserCard from "./UserCard.jsx";
import { users } from "../data/users";

export function UserList() {

    return (
        <>
            {users.map((user) => (
                <UserCard key={user.id} user={user} />
            ))}
        </>
    )
}

export default UserList;