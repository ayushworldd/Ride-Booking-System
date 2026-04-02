import React, { useState, useEffect, useContext } from 'react';
import { Car, ChevronRight, Clock, MapPin, X, Navigation, History } from 'lucide-react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const BookingPanel = ({ setMapCenter, setRouteCoords }) => {
    const { user, logout } = useContext(AuthContext);
    const [pickup, setPickup] = useState('New Delhi');
    const [driverInfo, setDriverInfo] = useState(null);
    const [dropoff, setDropoff] = useState('');
    
    // UI States: 'idle', 'calculating', 'ready', 'searching', 'accepted', 'started', 'completed'
    const [rideStatus, setRideStatus] = useState('idle');
    
    const [distanceKm, setDistanceKm] = useState(0);
    const [durationMin, setDurationMin] = useState(0);
    const [fare, setFare] = useState(0);

    const calculateRoute = async () => {
        if (!dropoff) return;
        setRideStatus('calculating');
        try {
            // Geocode using OSM Nominatim
            const pickupGeo = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(pickup)}&limit=1`);
            const dropoffGeo = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(dropoff)}&limit=1`);

            if(pickupGeo.data.length === 0 || dropoffGeo.data.length === 0) {
                 alert("Location not found! Try again.");
                 setRideStatus('idle');
                 return;
            }

            const pLat = parseFloat(pickupGeo.data[0].lat);
            const pLng = parseFloat(pickupGeo.data[0].lon);
            const dLat = parseFloat(dropoffGeo.data[0].lat);
            const dLng = parseFloat(dropoffGeo.data[0].lon);
            
            // Update parent Map state
            setMapCenter([pLat, pLng]);
            setRouteCoords({pickup: [pLat, pLng], drop: [dLat, dLng]});
            
            // Call OSRM Public API
            const osrmRes = await axios.get(`https://router.project-osrm.org/route/v1/driving/${pLng},${pLat};${dLng},${dLat}?overview=false`);
            const route = osrmRes.data.routes[0];
            const dist = (route.distance / 1000).toFixed(1);
            const dur = Math.round(route.duration / 60);

            setDistanceKm(dist);
            setDurationMin(dur);
            
            // Calculate Fare
            const estimatedFare = Math.round(50 + (dist * 15));
            setFare(estimatedFare);
            
            setRideStatus('ready');
        } catch (error) {
            console.error("OSRM/Geocode Error", error);
            setRideStatus('idle');
        }
    };

    const requestRide = async () => {
        setRideStatus('searching');
        try {
            const config = { headers: { Authorization: `Bearer ${user?.token}` } };
            const rideRes = await axios.post('http://localhost:8080/api/ride/request', {
                pickup: pickup,
                dropLocation: dropoff,
                distance: distanceKm,
                userId: user?.id,
                pickupLat: 28.6139, pickupLng: 77.2090
            }, config);
            const driverId = rideRes.data?.driverId;
            if (driverId) {
                const driverRes = await axios.get(`http://localhost:8080/api/driver/${driverId}`, config);
                setDriverInfo(driverRes.data);
            }
            setTimeout(() => setRideStatus('accepted'), 3000);
        } catch (error) {
            console.log("Failed to request", error);
            setTimeout(() => setRideStatus('accepted'), 3000);
        }
    };

    const cancelRide = () => {
        setRideStatus('idle');
        setDropoff('');
        setDistanceKm(0);
        setDriverInfo(null);
    };

    return (
        <div className="absolute bottom-0 w-full md:bottom-auto md:top-4 md:left-4 z-[1000] md:w-96 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 md:rounded-2xl rounded-t-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] overflow-hidden text-gray-900 dark:text-gray-100 flex flex-col transition-all duration-700 ease-spring">
            {/* Draggable indicator for mobile */}
            <div className="w-full flex justify-center py-3 md:hidden">
                <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            </div>

            <div className="p-6 pt-2 md:pt-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold tracking-tight">Get a ride</h2>
                    <div className="flex space-x-2">
                        <button onClick={() => window.location.href='/history'} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 transition"><History className="w-5 h-5"/></button>
                        <button onClick={logout} className="text-sm font-medium bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full">Logout</button>
                    </div>
                </div>

                {(rideStatus === 'idle' || rideStatus === 'calculating' || rideStatus === 'ready') && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Input Fields */}
                        <div className="relative mb-6">
                           <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700 flex flex-col items-center justify-between">
                             <div className="w-2.5 h-2.5 rounded-full bg-black dark:bg-white z-10 -ml-1 mt-1" />
                             <div className="w-2.5 h-2.5 rounded-sm bg-black dark:bg-white z-10 -ml-1 mb-1" />
                           </div>
                           
                           <div className="pl-10 space-y-3">
                             <div className="bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-3.5 flex items-center transition-colors focus-within:bg-gray-200/80 dark:focus-within:bg-gray-700/80">
                                <input value={pickup} onChange={(e) => setPickup(e.target.value)} className="bg-transparent w-full outline-none font-medium text-[15px]" placeholder="Current Location" />
                             </div>
                             <div className="bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-3.5 flex items-center transition-all focus-within:ring-2 ring-black dark:ring-white">
                                <input value={dropoff} onChange={(e) => setDropoff(e.target.value)} onBlur={calculateRoute} onKeyDown={(e)=> e.key === 'Enter' && calculateRoute()} className="bg-transparent w-full outline-none font-medium text-[15px]" placeholder="Where to? (e.g. Airport)" />
                             </div>
                           </div>
                        </div>

                        {rideStatus === 'calculating' && (
                             <div className="flex justify-center p-4">
                                <div className="w-6 h-6 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin"></div>
                             </div>
                        )}

                        {rideStatus === 'ready' && (
                            <div className="space-y-4 animate-in fade-in duration-500">
                               <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-black dark:border-white bg-white dark:bg-gray-800 cursor-pointer transition-transform hover:scale-[1.02] shadow-sm">
                                  <div className="flex items-center space-x-4">
                                    <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-xl">
                                        <Car className="w-7 h-7 text-black dark:text-white" />
                                    </div>
                                    <div>
                                      <h3 className="font-bold text-lg leading-tight">RideGo X</h3>
                                      <p className="text-xs text-gray-500 font-medium">{distanceKm} km • {durationMin} mins</p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <span className="font-bold text-xl">₹{fare}</span>
                                  </div>
                               </div>
                               <button onClick={requestRide} className="w-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex justify-center items-center">
                                  Confirm Ride <ChevronRight className="ml-1 w-5 h-5" />
                               </button>
                            </div>
                        )}
                    </div>
                )}

                {rideStatus === 'searching' && (
                    <div className="flex flex-col items-center justify-center py-12 animate-in fade-in zoom-in duration-500">
                        <div className="relative flex justify-center items-center w-28 h-28 mb-8">
                            <div className="absolute w-full h-full border-4 border-gray-200 dark:border-gray-700 rounded-full animate-ping opacity-75"></div>
                            <div className="absolute w-20 h-20 border-4 border-gray-300 dark:border-gray-600 rounded-full animate-ping opacity-50 animation-delay-300"></div>
                            <div className="absolute w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center flex-shrink-0 z-10 shadow-xl">
                               <Navigation className="w-8 h-8 text-white dark:text-black animate-pulse" />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">Finding a driver...</h2>
                        <p className="text-sm text-gray-500 mt-2 font-medium">Scanning network for RideGo X</p>
                        <button onClick={cancelRide} className="mt-8 text-red-500 font-bold p-3 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors w-full">
                            Cancel
                        </button>
                    </div>
                )}

                {rideStatus === 'accepted' && (
                    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <div className="flex justify-between items-center mb-6">
                           <div>
                               <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">Driver is arriving</h2>
                               <p className="text-sm font-bold text-gray-500 mt-1 flex items-center"><Clock className="w-4 h-4 mr-1 text-black dark:text-white" /> 2 mins</p>
                           </div>
                           <div className="bg-black text-white dark:bg-white dark:text-black font-bold px-3 py-1.5 rounded-lg">
                               Pin: 4812
                           </div>
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 flex items-center justify-between border border-gray-100/50 dark:border-gray-700/50 shadow-sm mb-6">
                            {driverInfo ? (
                                <>
                                    <div className="flex flex-col space-y-3">
                                        <h3 className="font-bold text-xl tracking-tight">{driverInfo.name}</h3>
                                        <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
                                            <span className="bg-gray-200 dark:bg-gray-700 text-black dark:text-white px-2 py-0.5 rounded flex items-center font-bold">{driverInfo.rating} ★</span>
                                            <span>{driverInfo.vehicle}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end space-y-3">
                                        <div className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border-2 border-white dark:border-gray-600 shadow-md">
                                            <img src="https://i.pravatar.cc/150?img=11" alt="Driver" className="w-full h-full object-cover" />
                                        </div>
                                        <span className="font-mono font-bold bg-gray-200 dark:bg-gray-900 px-2 py-1 rounded text-xs">{driverInfo.carPlate}</span>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex flex-col space-y-3">
                                        <h3 className="font-bold text-xl tracking-tight">Rajesh K.</h3>
                                        <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
                                            <span className="bg-gray-200 dark:bg-gray-700 text-black dark:text-white px-2 py-0.5 rounded flex items-center font-bold">4.9 ★</span>
                                            <span>Suzuki Dzire</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end space-y-3">
                                        <div className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border-2 border-white dark:border-gray-600 shadow-md">
                                            <img src="https://i.pravatar.cc/150?img=11" alt="Driver" className="w-full h-full object-cover" />
                                        </div>
                                        <span className="font-mono font-bold bg-gray-200 dark:bg-gray-900 px-2 py-1 rounded text-xs">DL 1C AA 1234</span>
                                    </div>
                                </>
                            )}
                        </div>

                        <button onClick={cancelRide} className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold py-4 rounded-xl flex items-center justify-center transition-colors hover:bg-red-100 dark:hover:bg-red-900/40">
                            <X className="mr-2 w-5 h-5" /> Cancel Ride
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingPanel;
