

const UserTable = ({ users }) => {
  return (
    <table className="table-auto border-collapse border w-full">
      <thead>
        <tr>
          <th className="border p-2">Name</th>
          <th className="border p-2">Email</th>
          <th className="border p-2">Company</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td className="border p-2">{user.name}</td>
            <td className="border p-2">{user.email}</td>
            <td className="border p-2">{user.company?.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
