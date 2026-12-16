import { FaGithub, FaInstagram, FaLinkedinIn, FaDiscord } from "react-icons/fa";
import './Contact.css'

function Contact() {
  return (
    <div className="contact-list">
      <a href="https://instagram.com/imrishabk" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
      <a href="https://github.com/imrishabk" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/rishab-karki-a2b139329/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a href="https://discord.com/users/510811205598969856" target="_blank" rel="noreferrer" aria-label="Discord"><FaDiscord /></a>
    </div>
  )
}

export default Contact;
