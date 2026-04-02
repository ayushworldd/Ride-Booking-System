export default function RideStatus({ ride }) {
    if (!ride) return null;

    return (
        <div>
            <h3>Status</h3>
            <p>{ride.status}</p>
            <p>Driver: {ride.driverId}</p>
        </div>
    );
}