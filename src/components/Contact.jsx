
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  BriefcaseBusiness,
  ArrowUpRight,
  Send,
  Mail,
  User,
  MessageSquare,
} from 'lucide-react'
import Reveal from './Reveal'

const contactLinks = [
  
  {
    title: 'LinkedIn',
    description: 'Connect with me professionally.',
    url: 'https://linkedin.com/in/muhammed-nishad-dev',
    icon: BriefcaseBusiness,
  },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const form = e.target

    const name = form.name.value
    const email = form.email.value
    const subject = form.subject.value
    const message = form.message.value

    const recipient = 'nishadnishu454@gmail.com'

    const body = `
    Name: ${name}
    Email: ${email}

    Message:
    ${message}
    `

  const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  window.location.href = mailtoLink
}

 

  return (
    <section id="contact" className="bg-[#10120f] px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lime-400 font-semibold tracking-widest uppercase text-sm">
              Let's connect
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4">
              Let's Build Something
              <span className="text-lime-400"> Together.</span>
            </h2>

            <p className="text-gray-400 leading-8 mt-6">
              I'm interested in learning, collaborating and exploring
              opportunities in software development. Feel free to connect
              with me.
            </p>
          </div>
        </Reveal>

        {/* Social cards */}
        <div className="flex justify-center max-w-3xl mx-auto mt-12">
          {contactLinks.map((link, index) => {
            const Icon = link.icon

            return (
              <Reveal key={link.title} delay={index * 0.15}>
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -7 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#171a15] p-6 hover:border-lime-400/50 transition-colors"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-lime-400/10 flex items-center justify-center">
                    <Icon size={26} className="text-lime-400" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">
                      {link.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      {link.description}
                    </p>
                  </div>

                  <ArrowUpRight size={20} className="text-lime-400" />
                </motion.a>
              </Reveal>
            )
          })}
        </div>

        {/* Contact Form */}
        <Reveal delay={0.2}>
          <div className="max-w-3xl mx-auto mt-16">

            <div className="rounded-3xl border border-white/10 bg-[#171a15] p-6 sm:p-10 shadow-[0_0_50px_rgba(163,230,53,0.04)]">

              <div className="mb-8">
                <div className="w-12 h-12 rounded-xl bg-lime-400/10 flex items-center justify-center mb-5">
                  <Mail size={24} className="text-lime-400" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Send Me a Message
                </h3>

                <p className="text-gray-400 mt-2">
                  Have a project or opportunity? Let's talk.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name and Email */}
                <div className="grid sm:grid-cols-2 gap-6">

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Your Name
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="w-full bg-[#10120f] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-600 outline-none focus:border-lime-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full bg-[#10120f] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-600 outline-none focus:border-lime-400 transition"
                      />
                    </div>
                  </div>

                </div>

                {/* Subject */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                    className="w-full bg-[#10120f] border border-white/10 rounded-xl py-4 px-4 text-white placeholder-gray-600 outline-none focus:border-lime-400 transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Message
                  </label>

                  <div className="relative">
                    <MessageSquare
                      size={18}
                      className="absolute left-4 top-4 text-gray-500"
                    />

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      rows="6"
                      required
                      className="w-full bg-[#10120f] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-600 outline-none focus:border-lime-400 transition resize-none"
                    />
                  </div>
                </div>

                
                

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-3 bg-lime-400 text-black font-bold py-4 rounded-xl hover:bg-lime-300 transition-all duration-300"
                >
                  Send Message
                  <Send size={19} />
                </motion.button>

              </form>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default Contact
