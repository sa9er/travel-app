import { Header, StatsCard, TripCard } from "~/components"
import { dashboardStats, user, allTrips } from "~/constants";

const {
    totalUsers,
    isersJoined,
    totalTrips,
    tripsCreated,
    userRole,
} = dashboardStats;

const dashboard = () => {
    

    return (
        <main className="dashboard wrapper">
            <Header
                title={`Welcome ${user?.name ?? 'Guest'} `}
                description="track activity, trends and popular destinations in real time"
            />
            <section className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <StatsCard 
                headerTitle="Total Trips"
                total={totalTrips}
                currentMonthCount={tripsCreated.currentMonth}
                lastMonthCount={tripsCreated.lastMonth}
            />
            <StatsCard 
                headerTitle="Active Users"
                total={userRole.total}
                currentMonthCount={userRole.currentMonth}
                lastMonthCount={userRole.lastMonth}
            />
            <StatsCard 
                headerTitle="Total Users"
                total={totalUsers}
                currentMonthCount={isersJoined.currentMonth}
                lastMonthCount={isersJoined.lastMonth}
            />
                </div>
            </section>
            <section className="container">
                <h1 className="text-xl font-semibold text-dark-100">
                    Created Trips
                </h1>
                <div className="trip-grid">
                    {allTrips.slice(0, 4).map(({id, name, imageUrls, tags, itinerary, estimatedPrice}) => (
                        <TripCard 
                        key={id} 
                        id={id.toString()}
                        name={name}
                        imageUrl={imageUrls[0]}
                        tags={tags}
                        location={itinerary?.[0]?.location || 'Unknown'}
                        price={estimatedPrice}
                        />
                    ))}
                </div>
            </section>
        </main>
    )
}

export default dashboard