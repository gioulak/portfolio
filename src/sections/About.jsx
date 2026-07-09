export const About = () => {
    return (
        <section id="about" className="py-24 px-6">
            <div className="max-w-2xl mx-auto text-center">
                <p className="font-mono text-sm tracking-widest text-primary uppercase mb-4">
                    About Me
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10">
                    A bit about who I am
                </h2>

                <div className="space-y-5 text-muted-foreground text-base sm:text-lg leading-relaxed text-left">
                    <p>
                        I'm Gioula, a final-year ECE student at the {" "}
                        <span className="text-foreground font-medium">
                            Technical University of Crete
                        </span>
                        . My coursework has taken me across computer architecture, distributed systems,
                        cryptography, and cloud infrastructure. I find myself most energized when building things that actually run: deployed services, working simulation, real pipelines.
                    </p>
                    <p>
                        I'm currently focusing on {" "}
                        <span className="text-primary font-medium">
                            cloud infrastructure and databases
                        </span>
                        , exploring how systems behave at scale. Outside of coursework I
                        build projects and write about what I learn on {" "}
                        <a href="https://medium.com/add-my-medium"
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline"
                        >
                            Medium
                        </a>
                        .
                    </p>
                </div>
                <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
                    <a href="#projects"
                    className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                        See my projects
                    </a>
                    <a
                    href="mailto:karatzapanagoula@gmail.com"
                    className="px-5 py-2.5 rounded-full glass text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                        Get in touch
                    </a>
                </div>
            </div>

        </section>
    );
};