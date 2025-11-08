import { useState, useEffect } from 'react';

const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                // Simulate an API call to fetch user data
                const response = await fetch('/api/user');
                if (!response.ok) {
                    throw new Error('Failed to fetch user');
                }
                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const login = async (credentials: Record<string, unknown>) => {
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });
            if (!response.ok) {
                throw new Error('Login failed');
            }
            const data = await response.json();
            setUser(data);
        } catch (err) {
            setError(err as Error);
        }
    };

    const logout = async () => {
        try {
            await fetch('/api/logout', {
                method: 'POST',
            });
            setUser(null);
        } catch (err) {
            setError(err as Error);
        }
    };

    return { user, loading, error, login, logout };
};

export default useAuth;