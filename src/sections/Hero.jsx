import {Button} from "@/components/Button";
import {ArrowRight, Download, ChevronDown, GitBranchIcon, Mail} from "lucide-react";
import {AnimatedBorderButton} from "@/components/AnimatedBorderButton";

const skills = [
    "Python", "Java", "Node.js", "PostgreSQL", "Docker", "Kubernetes", "GCP", "Github Actions",
    "Queueing Theory", "Distributed Systems", "Linux", "Git", "React", "AWS", "MongoDB",
];

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background img*/}
            <div className="absolute inset-0">
                <img src="/hero-bg.jpg" alt="background" className="w-full h-full object-cover opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
            </div> 

            {/** dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(30)].map((_, i) => (
                    <div className="absolute w-2 h-2 rounded-full opacity-60" 
                    style={{
                        backgroundColor: "rgb(167, 146, 222)",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 5}s`,    
                    }} 
                />
                ))}
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/** left col- text content Building and breaking distributed systems, queueing models, and cloud infrastructure — then writing about what I learn. */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                ECE @ TUC
                            </span>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                                Exploring how{" "}
                                <span className="text-primary glow-text">systems scale.</span>
                                <br />
                                Cloud, distributed systems & databases -
                                <br />
                                <span className="font-serif italic font-normal text-white">
                                    from theory to deployment.
                                </span>
                            </h1>

                            <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                                I'm Gioula, an ECE student at the Technical University of Crete with a focus on  distributed systems, cloud infrastructure and databases.
                            </p>
                        </div>

                        {/** CTAs */}
                        <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                            <Button size="lg">
                                <a href="#projects" className="flex items-center gap-2">
                                    View Projects <ArrowRight className="w-5 h-5" />
                                </a> 
                            </Button>
                            {/** MUST CREATE THE CV, NOW IS EMPTY */}
                            <AnimatedBorderButton>
                                <a href="/resume.pdf" download className="flex items-center gap-2">
                                    <Download className="w-5 h-5" />
                                    Download CV
                                </a>
                            </AnimatedBorderButton>
                        </div>

                        {/** Socials */}
                        <div className="flex items-center gap-4 animate-fade-in">
                            <span className="text-sm text-muted-foreground">Find me: </span>
                            {[
                                /** ADD LINKEDN LATER */
                                { icon: GitBranchIcon, href: "https://github.com/gioulak", label: "Github"},
                                { icon: Mail, href: "mailto:karatzapanagoula@gmail.com", label: "Email"},
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </a>
                            ))}
                        </div>
                    </div> 
                </div>

                {/** Skills */}
                <div className="mt-20 animate-fade-in animation-delay-600">
                    <p className="text-sm text-muted-foreground mb-6 text-center">
                        Technologies & topics I work with
                    </p>
                    <div className="relative overflow-hidden">
                         <div className="flex animate-marquee">
                            {[...skills, ...skills].map((skill, idx) => (
                                <div key={idx} className="flex shrink-0 px-8 py-4">
                                    <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                                    {skill}
                                    </span>
                                </div>
                            ))}
                         </div>
                    </div>
                </div>
            </div>

            {/** scroll hint */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in">
                <a 
                href="#about"
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                    <span className="text-xs uppercase tracking-wider">Scroll</span>
                    <ChevronDown className="w-6 h-6 animate-bounce" />
                </a>
            </div>
            
        </section>
    );
};