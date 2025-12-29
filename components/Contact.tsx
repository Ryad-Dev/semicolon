// import React, { useState } from 'react';
//     import { Mail, Phone, MapPin, Send } from 'lucide-react';

//     const Contact = () => {
//       const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         company: '',
//         message: ''
//       });

//       const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
        
//         // Simulate form submission
//         toast.success('Message envoyé avec succès ! Nous vous recontacterons rapidement.');
        
//         // Reset form
//         setFormData({
//           name: '',
//           email: '',
//           company: '',
//           message: ''
//         });
//       };

//       const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         setFormData({
//           ...formData,
//           [e.target.name]: e.target.value
//         });
//       };

//       return (
//         <section id="contact" className="py-20 bg-zinc-950">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-16">
//               <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
//                 Contactez-nous
//               </h2>
//               <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
//                 Prêt à transformer votre idée en succès digital ? Parlons de votre projet !
//               </p>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//               {/* Contact Info */}
//               <div className="space-y-8">
//                 <div>
//                   <h3 className="text-2xl font-bold text-white mb-6">Parlons de votre projet</h3>
//                   <p className="text-zinc-300 text-lg leading-relaxed mb-8">
//                     Nous sommes là pour vous accompagner dans la création de votre site web. 
//                     Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé.
//                   </p>
//                 </div>

//                 <div className="space-y-6">
//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-blue-500/20 rounded-lg">
//                       <Mail className="w-6 h-6 text-blue-400" />
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold">Email</h4>
//                       <p className="text-zinc-300">contact@startupweb.fr</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-blue-500/20 rounded-lg">
//                       <Phone className="w-6 h-6 text-blue-400" />
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold">Téléphone</h4>
//                       <p className="text-zinc-300">+33 1 23 45 67 89</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-blue-500/20 rounded-lg">
//                       <MapPin className="w-6 h-6 text-blue-400" />
//                     </div>
//                     <div>
//                       <h4 className="text-white font-semibold">Adresse</h4>
//                       <p className="text-zinc-300">123 Avenue de l'Innovation<br />75001 Paris, France</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Contact Form */}
//               <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-8 border border-zinc-800">
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
//                         Nom complet *
//                       </label>
//                       <input
//                         type="text"
//                         id="name"
//                         name="name"
//                         required
//                         value={formData.name}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                         placeholder="Votre nom"
//                       />
//                     </div>

//                     <div>
//                       <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
//                         Email *
//                       </label>
//                       <input
//                         type="email"
//                         id="email"
//                         name="email"
//                         required
//                         value={formData.email}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                         placeholder="votre@email.com"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="company" className="block text-sm font-medium text-zinc-300 mb-2">
//                       Entreprise
//                     </label>
//                     <input
//                       type="text"
//                       id="company"
//                       name="company"
//                       value={formData.company}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                       placeholder="Nom de votre startup"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
//                       Message *
//                     </label>
//                     <textarea
//                       id="message"
//                       name="message"
//                       required
//                       rows={5}
//                       value={formData.message}
//                       onChange={handleChange}
//                       className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
//                       placeholder="Décrivez votre projet et vos besoins..."
//                     ></textarea>
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 group"
//                   >
//                     <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                     Envoyer le message
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>
//       );
//     };

//     export default Contact;