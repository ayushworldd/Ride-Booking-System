import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';

const RideHistory = () => {
    const { user } = useContext(AuthContext);
    const [rides, setRides] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            if (!user) return;
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get(`http://localhost:8080/api/ride/history/${user.id}`, config);
                setRides(res.data);
            } catch (err) {
                console.error("Failed to fetch history");
            }
        };
        fetchHistory();
    }, [user]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 text-gray-900 dark:text-gray-100">
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center space-x-4 mb-8">
                    <button onClick={() => navigate('/')} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-3xl font-bold">Your Trips</h1>
                </div>

                {rides.length === 0 ? (
                    <div className="text-center text-gray-500 py-12 bg-white dark:bg-gray-800 rounded-2xl shadow">
                        No previous rides found.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {rides.map(ride => (
                            <div key={ride.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col space-y-3">
                                <div className="flex justify-between items-start">
                                    <span className="font-bold text-lg text-green-600">₹{ride.fare}</span>
                                    <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded font-bold">{ride.status}</span>
                                </div>
                                
                                <div className="flex items-start space-x-3 text-sm">
                                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                                    <div>
                                        <p className="font-medium">{ride.pickup}</p>
                                        <p className="text-gray-500 mt-1">To: {ride.dropLocation}</p>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400 flex space-x-4 pt-2 border-t border-gray-100 dark:border-gray-700">
                                    <span>Distance: {ride.distance} km</span>
                                    <span>Duration: {ride.duration} min</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RideHistory;
