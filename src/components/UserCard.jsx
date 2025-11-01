import React from "react"


export function UserCard({ user }) {

    return (
        <ul>
            <li>name: {user.name}</li>
            <li>mail: {user.email}</li>
            <li>phone {user.phone}</li>
        </ul>
    )
}

export default UserCard;