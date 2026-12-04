import AsciiLion from "../resources/ascii/LionAscii"
import Terminal from "../resources/terminal"

export default function Experience(){
    const skills = [
        {group: "Languages", items: [" C#"," Python", " JS", " C"]},
        {group: "Backend", items: [" .NET", " ASP.NET", " Entity Framework", " Flask", " Node.js", " Express", " SQLALchemy", " REST APIs", " API Design"]},
        {group: "Frontend", items: [" React.js", " Next.js", " jQuerey", " AJAX", " WTForms", " Ascii.Rest", " Tailwind", " emotion"]},
        {group: "Data", items: [" PostgreSQL", " Database Design", " NoSQL"]},
        {group: "DevOps", items: [" AWS CloudFormation", " Terraform", " Azure DevOps", " Google Cloud (Firebase)", " Kubernetes", " CI/CD", " Infrastructure as Code", " Kaggle", " Docker", " Distrobox", " Jasmine"]},
        {group: "Other", items:[" Agile", " SCRUM", " OpenAI API", " Hugging Face"]},
        
    ]
    const jobHistory = [
        {title: "Software Developer I", company: "HiveTek", timePeriod: "08/2025-09/2025", employmentType: "Contract", responsibilities:"Engineered Infrastructure as Code with AWS CloudFormation and Terraform to automate provisioning, deployment pipelines, and configuration management in a DevOps workflow. Optimized scalable multi-app cloud environments, reducing manual overhead and supporting rapid Agile iteration cycles.", active: false},
        {title: "Fullstack Developer", company: "Intelagen", timePeriod: "09/2025-09/2026", employmentType: "Contract", responsibilities:"Developed production features for a cryptocurrency dashboard using React, TypeScript, Python, and Firebase. Integrated Gen AI capabilities with backend APIs and implemented client-side state management for real-time dashboard interactions. Collaborated within an Agile SCRUM team to deliver and maintain features for a production SaaS application", active: false}

    ]
    return(
        <div className="max-w-8xl px-6 md:px-16 pt-16 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="fixed bottom-0 right-0 -z-10 pointer-events-none opacity-70">
                    <AsciiLion />
                  </div>
            <section id="jobHistory" className="nw-panel">
                <h1 className="glow flicker tracking-widest uppercase">//Experience</h1>
                {
                    jobHistory.map((j) => {
                        return(<div className="grid md:grid-cols-2">
                                    <h4 key={j.title} className="flicker glow">{j.title}</h4>
                                    <h4 key={j.company} className="flicker glow grid-cols-1">:: {j.company}</h4>
                                    <p key={j.timePeriod}>{j.timePeriod}</p>
                                    <p key={j.employmentType}>:: {j.employmentType}</p>
                                    <p key={j.responsibilities} className="text-wrap">{j.responsibilities}</p>
                                    <br/>
                                </div>)
                    })
                }
            </section>

            <section id="skills" className="nw-panel">
                <h1 className="flicker glow tracking-widest uppercase">//Skills</h1>
                {
                    skills.map((s) => {
                        return(<div>
                                <ul>
                                    <li>
                                        <h3 key={s.group} className="glow flicker">{s.group}</h3>
                                        <ul>
                                            <li key={s.items}>{s.items}</li>
                                        </ul>
                                    </li>
                                </ul>

                                </div>)
                    })
                }
                
            </section>
            <Terminal/>    
        </div>
    )
}