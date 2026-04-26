import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Github, Download } from "lucide-react";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4 md:p-8 lg:p-12 font-sans selection:bg-accent/30">
      <div className="max-w-[800px] mx-auto bg-white shadow-2xl rounded-lg overflow-hidden border border-slate-100 print:shadow-none print:border-none">
        
        {/* Header Section */}
        <header className="bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden">
          <div className="relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase"
            >
              Yash Patidar
            </motion.h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-base opacity-90">
              <div className="space-y-2">
                <a href="mailto:yashpatidar862@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Mail size={16} /> yashpatidar862@gmail.com
                </a>
                <a href="tel:8109856064" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Phone size={16} /> 8109856064
                </a>
                <div className="flex items-center gap-2">
                  <MapPin size={16} /> India
                </div>
              </div>
              <div className="space-y-2">
                <a href="https://linkedin.com/in/yashpatidar06" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Linkedin size={16} /> linkedin.com/in/yashpatidar06
                </a>
                <a href="https://github.com/Y-A-S-H-0-6" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Github size={16} /> github.com/Y-A-S-H-0-6
                </a>
              </div>
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-20" />
        </header>

        {/* Content Section */}
        <div className="p-8 md:p-12 space-y-10">
          
          {/* Summary/Skills */}
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-accent"></span> Skills
            </h2>
            <p className="font-medium text-slate-700 leading-relaxed">
              HTML , CSS , JavaScript , React.js , Node.js , Express.js , Mongo DB , Git .
            </p>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-accent"></span> Education
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">Bachelor of Technology, Computer Science and Engineering</h3>
                  <span className="text-sm font-bold text-slate-400">2021 - 2025</span>
                </div>
                <p className="text-slate-600">Mandsaur University, GPA: 8.01/10.00</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold">Higher Secondary School</h4>
                  <p className="text-slate-600 text-sm">Indian Public School - 91.2%</p>
                </div>
                <div>
                  <h4 className="font-bold">Secondary School</h4>
                  <p className="text-slate-600 text-sm">Indian Public School - 92.2%</p>
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-accent"></span> Experience
            </h2>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-lg">Web developer in React.js</h3>
                  <span className="text-sm font-bold text-slate-400 uppercase">06/2024 - 09/2024</span>
                </div>
                <p className="text-accent font-bold text-sm mb-3">Technohacks edutech</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm">
                  <li>Completed 3 projects as part of an internship program, submitting work with GitHub.</li>
                  <li>Built a cricket game application using React.js, implementing game logic and real-time score updates.</li>
                  <li>Designed and launched a e-commerce website landing page, enhancing UI/UX and engagement.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-lg">Full stack web developer</h3>
                  <span className="text-sm font-bold text-slate-400 uppercase">04/2023 - 09/2023</span>
                </div>
                <p className="text-accent font-bold text-sm mb-3">CodSoft</p>
                <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm">
                  <li>Engineered a major travel website, integrating interactive features for enhanced user experience.</li>
                  <li>Taught and guided three batches of full-stack development in PHP.</li>
                  <li>Worked on education-based initiatives to teach IT-related courses to students.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-accent"></span> Projects
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-indigo-600">Interview-AI – React.js, Node.js, Express.js, MongoDB</h3>
                <p className="text-sm text-slate-600 mt-2 italic">AI-powered interview preparation platform analyzing resumes and job descriptions.</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm mt-3">
                  <li>Generated tailored technical and behavioral interview questions.</li>
                  <li>Implemented AI-generated PDF report feature for downloading interview guides.</li>
                  <li>Developed with React, Node.js, Express, and MongoDB Atlas with JWT authentication.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-indigo-600">Invoice Management Application – React.js, Node.js, Express.js, MongoDB</h3>
                <p className="text-sm text-slate-600 mt-2 italic">Responsive Invoice Generator for efficient business management.</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm mt-3">
                  <li>Real-time invoice calculation, tax handling, and total amount generation.</li>
                  <li>PDF export functionality for printing and downloading invoices.</li>
                  <li>Integrated form validation for accurate and error-free invoice generation.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-indigo-600">Employee Management System – React.js, Node.js, MySQL, CSS</h3>
                <p className="text-sm text-slate-600 mt-2 italic">Full-stack system for managing employee tasks and records.</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm mt-3">
                  <li>Implemented task CRUD (Create, Read, Update, Delete) features.</li>
                  <li>Utilized MySQL database with complex SQL JOIN queries for dynamic data display.</li>
                </ul>
              </div>
            </div>
          </section>

        </div>
        
        {/* Footer actions - hidden in print */}
        <footer className="p-8 bg-slate-50 border-t border-slate-100 flex justify-center gap-4 print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-bold hover:bg-black transition-all"
          >
            <Download size={18} /> Download/Print PDF
          </button>
        </footer>
      </div>
      
      {/* Back to site link - floating */}
      <div className="fixed bottom-8 right-8 print:hidden">
        <a 
          href="/" 
          className="bg-accent text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform inline-block"
        >
          Back to Portfolio
        </a>
      </div>
    </div>
  );
}
