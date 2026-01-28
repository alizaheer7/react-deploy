import { useEffect, useState } from "react";

export function PaginatedUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUsers() {
            try {
                setLoading(true);

                const response = await getUsersPaginated(pageXOffset, POST_PER_PAGE)
                // const res = await fetch(
                //     "https://jsonplaceholder.typicode.com/users"
                // );

                // if (!res.ok) throw new Error("Fetch failed");

                const data = await res.data;
                setUsers(data);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);

    return (
        <div>
            <h2>Users</h2>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {users.map((u) => (
                <div key={u.id}>
                    <p>{u.name} — {u.email}</p>
                </div>
            ))}
        </div>
    );
}