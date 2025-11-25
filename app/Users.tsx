import { Skeleton, Table } from "antd";
import { UserType } from "./Types"

type UsersType = {
    users: UserType[]
}

const columns = [
    {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
    },
    {
        title: 'First Name',
        dataIndex: 'firstName',
        key: 'firstName',
    },
    {
        title: 'Last Name',
        dataIndex: 'lastName',
        key: 'lastName',
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
    },
    {
        title: 'Phone',
        dataIndex: 'phone',
        key: 'phone',
    },
];

function Users({ users }: UsersType) {
    return (
        <div>
        {
            users.length > 1 ?
            <Table dataSource={users} columns={columns} pagination={{ pageSize: 5 }} rowKey="id" />
            :
            <Skeleton active />
        }
        </div>
    )
}

export default Users
