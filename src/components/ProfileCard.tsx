interface StatProps {
    title : string
    text : string
    hint? : string
}

interface ProfileCardProps {
    title : string
    description : string
    profileImage : string
    stats : StatProps[]
}

export default function ProfileCard({ title, description, profileImage, stats } : ProfileCardProps) {
    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-[auto_1fr] grid-rows-2 p-4 items-center gap-x-4 max-h-48 border-3 rounded-lg">
                <img src={profileImage} alt="" className="row-span-2 rounded-full aspect-square object-cover max-w-32" />

                <h1 className="text-4xl font-bold">
                    {title}
                </h1>

                <p>
                    {description}
                </p>
            </div>

            <div>
                {stats.map((stat, index) => (
                    <div key={index} className="border-3 rounded-lg p-4">
                        <div>
                            {stat.title}
                        </div>

                        <div>
                            {stat.text}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
