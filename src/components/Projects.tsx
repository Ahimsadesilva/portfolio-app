import { cn } from "@/lib/utils";

export default function Projects() {
  const projects = [
    { title: "Server Optimization", desc: "Optimized standalone and Veritas cluster servers. Ensured stability and future capability using Dynatrace & SQL analytics." },
    { title: "Autosys Job Monitoring", desc: "Implemented Dynatrace integrations for real-time alerting, automating status reporting to reduce business disruptions." },
    { title: "Infrastructure Patching", desc: "Led recurring server patching and Java/WebSphere upgrades, decreasing manual errors leveraging Ansible." },
    { title: "Client Data Integration", desc: "Developed API integrations syncing client data into Zendesk, enhancing ETL flows and customer experience." },
  ];

  return (
    <section className="bg-[#121212] py-32 px-6 md:px-12 relative z-10 w-full min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <h3 className="text-4xl md:text-6xl font-bold text-white mb-16 tracking-tight">
          Selected Projects & Experience
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, i) => (
            <div 
              key={i} 
              className={cn(
                "group relative h-[450px] rounded-3xl p-8 flex flex-col justify-end overflow-hidden",
                "bg-white/5 border border-white/10 backdrop-blur-md",
                "transition-all duration-700 hover:bg-white/10 hover:border-white/20 hover:-translate-y-3 hover:shadow-2xl hover:shadow-white/5",
                "cursor-pointer"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="relative z-10 transform transition-transform duration-500 group-hover:translate-y-[-10px]">
                <h4 className="text-3xl font-semibold text-white mb-3">{proj.title}</h4>
                <p className="text-neutral-400 text-lg">{proj.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
