"use client"
import { useEffect, useState } from "react";
import Users from "./Users";
import { UserType } from "./Types";
import { Button } from "antd";

export default function Home() {
    const [ users, setUsers ] = useState<UserType[]>([
        {
            id: 0,
            firstName: "No",
            lastName: "Name",
            age: 0,
            email: "unavailable@gmail.com",
            phone: "+12345678"
        }
    ])

    async function getUsers() {
        // Make the state empty to show data change
        setUsers([])
        const result = await fetch("https://dummyjson.com/users")
        const data = await result.json()
        setUsers(data.users)
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <div className="p-30">
            <div className="flex justify-between items-center">
                <h1 className="font-bold text-2xl mb-8">Users Data</h1>
                <Button type="primary" onClick={() => getUsers()}>Refresh</Button>
            </div>

            <Users users={users} />
        </div>
    );
}
