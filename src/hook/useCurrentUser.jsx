import { useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AuthContext } from '../provider/AuthProvider';
import useAxiosSecure from './useAxiosSecure';

const useCurrentUser = () => {

    const axiosSecure = useAxiosSecure();
    const { user } = useContext(AuthContext);

    const { refetch, data: currentUser } = useQuery({
        queryKey: ['currentUser', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/currentUsers?email=${user?.email}`);
            console.log(user);
            
            return res.data;
        }
    });
    return {refetch, currentUser}
};

export default useCurrentUser;