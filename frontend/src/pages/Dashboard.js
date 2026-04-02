import React, { useState } from "react";
import MapUI from "../components/MapUI";
import BookingPanel from "../components/BookingPanel";
import { Menu, User, Settings, HelpCircle } from "lucide-react";

export default function Dashboard() {
    const [menuOpen, setMenuOpen] = useState(false);
    
    // Lift map centering and routing state here
    const [mapCenter, setMapCenter] = useState([28.6139, 77.2090]); // Delhi
    const [routeCoords, setRouteCoords] = useState(null); // {pickup: [lat,lng], drop: [lat,lng]}

    return (
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 dark:bg-gray-900">
            {/* The Map takes full screen below everything */}
            <MapUI center={mapCenter} routeCoords={routeCoords} />

            {/* Floating Booking Panel on the left */}
            <BookingPanel setMapCenter={setMapCenter} setRouteCoords={setRouteCoords} />

            {/* Floating Profile/Menu Button on top right */}
            <div className="absolute top-4 right-4 z-[2000]">
                <button 
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:scale-105 transition-transform">
                    <Menu className="w-6 h-6 text-black dark:text-white" />
                </button>

                {/* Dropdown Menu */}
                {menuOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl py-2 animate-in fade-in zoom-in-95 duration-200 border border-gray-100 dark:border-gray-700">
                        <button className="flex items-center w-full px-4 py-2.5 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-200 transition-colors">
                            <User className="w-4 h-4 mr-3" /> Profile
                        </button>
                        <button className="flex items-center w-full px-4 py-2.5 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-200 transition-colors">
                            <Settings className="w-4 h-4 mr-3" /> Settings
                        </button>
                        <button className="flex items-center w-full px-4 py-2.5 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-200 transition-colors">
                            <HelpCircle className="w-4 h-4 mr-3" /> Support
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}