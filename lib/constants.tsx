export interface Events {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: Events[] = [
    {
        title: "JS World Conference 2026",
        image: "/images/event1.png",
        slug: "js-world-conference-2026",
        location: "Amsterdam, Netherlands",
        date: "2026-02-11",
        time: "09:00 AM",
    },
    {
        title: "React Summit 2026",
        image: "/images/event2.png",
        slug: "react-summit-2026",
        location: "Berlin, Germany",
        date: "2026-03-25",
        time: "10:00 AM",
    },
    {
        title: "Next.js Conf 2026",
        image: "/images/event3.png",
        slug: "nextjs-conf-2026",
        location: "San Francisco, USA",
        date: "2026-05-15",
        time: "08:30 AM",
    },
    {
        title: "DevOps Days 2026",
        image: "/images/event4.png",
        slug: "devops-days-2026",
        location: "London, UK",
        date: "2026-06-10",
        time: "09:00 AM",
    },
    {
        title: "AI & ML Expo 2026",
        image: "/images/event5.png",
        slug: "ai-ml-expo-2026",
        location: "Tokyo, Japan",
        date: "2026-08-20",
        time: "11:00 AM",
    },
    {
        title: "Global Tech Hackathon",
        image: "/images/event6.png",
        slug: "global-tech-hackathon",
        location: "Online",
        date: "2026-10-05",
        time: "12:00 PM",
    }
];

export default events;
