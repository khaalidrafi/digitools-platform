export default function Stats() {

    const statsData = [
        {
            name: "Active Users",
            number: "50K+",
        },
        {
            name: "Premium Tools",
            number: "200+",
        },
        {
            name: "Rating",
            number: "4.9",
        }
    ]
    
    return (
        <div className="brand-color px-20 py-10 flex justify-center items-center">
            {statsData.map((stat) => (
                <div className="stat-item flex flex-col px-35 gap-1 items-center">
                    <h3 className="text-5xl font-bold">{stat.number}</h3>
                    <p className="text-xl font-light">{stat.name}</p>
                </div>
            ))}
        </div>
        );
};
