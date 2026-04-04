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
        <div className="brand-color px-10 py-5 md:px-20 md:py-10 flex justify-center items-center">
            {statsData.map((stat) => (
                <div className="stat-item flex flex-col px-3 sm:px-10 md:px-15 lg:px-27 gap-1 w-fit items-center">
                    <h2 className="text-2xl md:text-5xl px-5 font-bold">{stat.number}</h2>
                    <p className="text-sm md:text-lg font-light">{stat.name}</p>
                </div>
            ))}
        </div>
        );
};
