import { GitBranch, Mail, FileText } from "lucide-react";

const contacts = [
    {
        icon: Mail,
        label: "Email",
        value: "karatzapanagoula@gmail.com",
        href: "mailto:karatzapanagoula@gmail.com",
    },
    {
        icon: GitBranch,
        label: "Github",
        value: "github.com/gioulak",
        href: "https://github.com/gioulak",
    },
    {
        icon: FileText,
        label: "Resume",
        value: "Download DV",
        href: "/resume.pdf",
        download: true,
    },
];

export const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6">
            <div className="max-w-2xl mx-auto text-center">
                <p className="font-mono text-sm tracking-widest test-primary uppercase mb-4">
                    Contact
                </p>

                <h2 className="text-3xl sm:text:4xl font-bold text-foregroung mb-4">
                    Let's get in touch
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-12">
                    {contacts.map((contact, idx) => (
                        <a
                            key={idx}
                            href={contact.href}
                            target={contact.download ? undefined : "_blank"}
                            rel={contact.download ? undefined : "noreferrer"}
                            download={contact.download}
                            className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 hover:text-primary transition-a;; duration-300 group text-left"
                        >
                            <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                                <contact.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-0.5">
                                    {contact.label}
                                </p>
                                <p className="text-sm text-foreground font-medium">
                                    {contact.value}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>

                <p className="text-muted-foreground/50 text-sm font-mono">
                Built with React + Tailwind · Deployed on Vercel
                </p>
            </div>

        </section>
        );
};