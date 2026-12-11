import { useState, FormEvent } from 'react';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../../data/links';

// Define the shape of our form data and errors
interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const LINKS = {
  email: "your-email@example.com", // Update this!
  linkedin: "https://www.linkedin.com/in/YOUR-HANDLE", // Update this!
  github: "https://github.com/YOUR-HANDLE" // Update this!
};

const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxx". Empty = form shows "not connected".

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: 'error' | 'success' | ''; message: string }>({
    type: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (formData.name.trim().length < 2) {
      newErrors.name = "Enter your full name.";
      isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
      isValid = false;
    }
    if (formData.subject.trim().length < 3) {
      newErrors.subject = "Enter a subject.";
      isValid = false;
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = "Write at least 10 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!validateForm()) return;

    if (!FORM_ENDPOINT) {
      setStatus({ type: 'error', message: "The form is not connected yet. Set FORM_ENDPOINT, or email me directly." });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Failed");

      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus({ type: 'success', message: "Message sent. Thank you, I'll reply soon." });
    } catch (error) {
      setStatus({ type: 'error', message: "Your message was not sent. Check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12">
      
      {/* Left Side: Text and Links */}
      <div>
        <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-extrabold text-[#0B1F3A] leading-[1.1] tracking-tight">
          Have an Idea? Let's Build Something.
        </h2>
        <p className="mt-4 text-[#667085]">
          I'm open to connecting with engineers, founders, recruiters, and organizations working on meaningful technology. Whether it's an opportunity, collaboration, freelance project, or an interesting problem to solve, I'd love to hear from you.
        </p>

                <ul className="mt-6 font-semibold text-[#17365D] space-y-3">
          <li>
            <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex items-center gap-3 hover:text-[#0B1F3A] transition-colors">
              <FiMail className="text-lg" /> {SOCIAL_LINKS.email}
            </a>
          </li>
          <li>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#0B1F3A] transition-colors">
              <FiLinkedin className="text-lg" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#0B1F3A] transition-colors">
              <FiGithub className="text-lg" /> GitHub
            </a>
          </li>
        </ul>
      </div>

      {/* Right Side: Form */}
      <form onSubmit={handleSubmit} noValidate className="w-full">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[#0B1F3A] mt-4">Full name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            aria-invalid={!!errors.name}
            className="w-full mt-1 px-3 py-2.5 border border-[#E5EAF0] rounded-md focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A] transition-colors"
          />
          <div className="text-[#dc2626] text-sm min-h-[1.2em]">{errors.name}</div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#0B1F3A] mt-4">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            aria-invalid={!!errors.email}
            className="w-full mt-1 px-3 py-2.5 border border-[#E5EAF0] rounded-md focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A] transition-colors"
          />
          <div className="text-[#dc2626] text-sm min-h-[1.2em]">{errors.email}</div>
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-[#0B1F3A] mt-4">Subject</label>
          <input
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={!!errors.subject}
            className="w-full mt-1 px-3 py-2.5 border border-[#E5EAF0] rounded-md focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A] transition-colors"
          />
          <div className="text-[#dc2626] text-sm min-h-[1.2em]">{errors.subject}</div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-[#0B1F3A] mt-4">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            className="w-full mt-1 px-3 py-2.5 border border-[#E5EAF0] rounded-md focus:border-[#0B1F3A] focus:outline-none focus:ring-1 focus:ring-[#0B1F3A] transition-colors resize-y"
          />
          <div className="text-[#dc2626] text-sm min-h-[1.2em]">{errors.message}</div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 inline-flex items-center justify-center px-6 py-2.5 rounded-md font-semibold bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#17365D] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isSubmitting ? 'Sending...' : 'Send message'}
        </button>

        {/* Status Message */}
        {status.message && (
          <p 
            className={`mt-3 text-sm ${status.type === 'error' ? 'text-[#dc2626]' : 'text-[#047857]'}`}
            aria-live="polite"
          >
            {status.message}
          </p>
        )}
      </form>
    </section>
  );
}