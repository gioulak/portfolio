import { ExternalLink, GitBranch, Clock } from "lucide-react";

const projects = [
    {
        title: "Distributed Project Management System",
        description:
            "Microservices-based project management app deployed on Google Cloud Platform. Built with a React frontend, Node.js services \
            , and MongoDB/MySQL databases, containerized with Docker and orchestrated on GCP.",
            tech: ["React", "Node.js", "Docker", "GCP", "MongoDB", "MySQL"],
            github: "https://github.com/gioulak/project-management-system",
            live: null,
            status: "active",
    },
    {
        title: "MapReduce on Kubernetes",
        description:
            "Team project implementing a MapReduce framework deployed on Kubernetes. Responsible for \
            infrastucture, K8s dployment, security and demo. Uses Spring Boot microservices with PostgreSQL, Redis, MinIO and Keycloack.",
            tech: ["Java", "Spring Boot", "Kubernetes", "PostgreSQL", "Redis", "MinIO", "Keycloack"],
            github: "https://github.com/avenetis/Distributed-Systems",
            live: null,
            status: "active",
    },
    {
        title: "Datacenter Queueing Simulator",
        description:
            "Discrete-event simulator in Python modeling datacenter scheduling policies based on Mor Harchol-Batler's research. \
            Implements FCFS, skip-over and SRPT policies across multiserver-job workloads, comparing theoretical vs simulated preformance.",
            tech: ["Python", "Queueing Theory", "Diecrete-Event Simulation", "NumPy"],
            github: "https://github.com/gioulak/YOUR_REPO",
            live: null,
            status: "active",
    },
    {
        title: "Distributed Job Scheduler",
        description:
            "A distributed task queue and job scheduler backed by PostgreSQL. Applies \
            scheduling theory (FCFS, priority queues) to a real system, deployed on GCP with Cloud SQL. Currently in development",
            tech: ["PostgreSQL", "Python", "GCP", "Cloud SQL", "Docker"],
            github: null,
            live: null,
            status: "coming-soon",
    },
];

export const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <p className="font-mono text-sm tracking-widest text-primary uppercase mb-4">
                        Projects
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bols text-foreground">
                        Things I've built
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className={`glass rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:border-primary/30 ${project.status === "coming-soon" ? "opacity-70" : "" }`}
                        >
                            {/** header */}
                            <div className="flex items-start justify-between gap-4"> 
                                <h3 className="text-lg font-semibold text-foreground leading-snug">
                                    {project.title}
                                </h3>
                                {project.status === "coming-soon" && (
                                    <span className="flex items-center gap-1 text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full whitespace-nowrap">
                                        <Clock className="w-3 h-3" />
                                        In Progress
                                    </span>
                                )}
                            </div>

                            {/** description */}
                            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                                {project.description}
                            </p>

                            {/** tech stack */}
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-mono"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/** Links */}
                            {project.status !== "coming-soon" && (
                                <div className="flex items-center gap-4 pt-1">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2.5 text-sm text-mutes-foreground hover:text-primary transition-colors"
                                        >
                                            <GitBranch className="w-4 h-4" />
                                            Github
                                        </a>
                                    )}
                                    {!project.github && (
                                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground/50 cursor-default">
                                            <GitBranch className="w-4 h-4" />
                                            Repo coming soon
                                        </span>
                                    )}
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            Live
                                        </a>
                                    )}
                                    </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </section>
        );
};