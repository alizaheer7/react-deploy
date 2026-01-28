import { useEffect, useState } from "react";

export function SearchWithDebounce() {
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAllUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch the users");
                }

                const data = await response.json();
                setUsers(data);
                setFilteredUsers(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAllUsers();
    }, []);

    // Debounce logic
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Filter users
    useEffect(() => {
        if (!debouncedSearch.trim()) {
            setFilteredUsers(users);
            return;
        }

        const searchLower = debouncedSearch.toLowerCase();

        const filtered = users.filter((user) => {
            return (
                user.name.toLowerCase().includes(searchLower) ||
                user.email.toLowerCase().includes(searchLower)
            );
        });

        setFilteredUsers(filtered);
    }, [debouncedSearch, users]);

    // ✅ FIX: event parameter added
    const handleChangeSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleClearSearch = () => {
        setSearchTerm("");
        setDebouncedSearch("");
    };

    if (loading) {
        return <p>Loading users...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h2>Realtime search character by character</h2>

            <input
                type="text"
                placeholder="Search by name or email"
                value={searchTerm}
                onChange={handleChangeSearch}
            />

            {searchTerm && (
                <button onClick={handleClearSearch}>✖ Clear</button>
            )}

            <div>
                {debouncedSearch ? (
                    <p>Searching for: "{debouncedSearch}"</p>
                ) : (
                    <p>Start typing to search</p>
                )}
            </div>

            <p>
                Showing {filteredUsers.length} out of {users.length}
            </p>

            {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                    <div key={user.id} className="user-card">
                        <h3>{highlightText(user.name, debouncedSearch)}</h3>
                        <p>📧 {highlightText(user.email, debouncedSearch)}</p>
                        <p>🏢 {user.company.name}</p>
                        <p>🌐 {user.website}</p>
                    </div>
                ))
            ) : (
                <p>
                    No users found matching "{debouncedSearch}". Try a different
                    search.
                </p>
            )}
        </div>
    );
}

// ✅ Highlight helper (FIXED)
function highlightText(text, highlight) {
    if (!highlight.trim()) {
        return text;
    }

    // ✅ FIX: correct RegExp syntax
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return (
        <span>
            {parts.map((part, index) =>
                regex.test(part) ? (
                    <strong key={index}>{part}</strong>
                ) : (
                    <span key={index}>{part}</span>
                )
            )}
        </span>
    );
}