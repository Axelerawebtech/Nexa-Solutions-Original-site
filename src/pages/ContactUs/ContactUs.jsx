import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone} from "@fortawesome/free-solid-svg-icons";
import { faEnvelope ,faLocationCrosshairs } from "@fortawesome/free-solid-svg-icons";
import emailjs from '@emailjs/browser';
import { useRef } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const ContactForm = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
  
    emailjs
      .sendForm('service_iv1qh4i', 'template_qof0uwd', form.current, {
        publicKey: 'sNYJPJtMYAkXvF7e4',
      })
      .then(
        () => {
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          form.current.reset();
        },
        (error) => {
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          console.log('FAILED...', error.text);
        }
      );
  };
  
  
    return (
      <>
      <div className="bg-[#add8e6] pt-30">
      <div className="max-w-7xl mx-auto p-6 md:p-12 grid md:grid-cols-2 gap-3 items-center">
        {/* Left Side - Contact Info */}
        <div className="flex flex-col mb-35">
          <img src='/logo-k7.png ' className='w-34'  />
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-2">
            Feel free to use the form or drop us an email.
          </p>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-gray-700">
            <FontAwesomeIcon icon={faPhone} />
              <span>+ 1 618-616-4671</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
            <FontAwesomeIcon icon={faEnvelope} />
              <span>k7mgroup@gmail.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-700">
            <FontAwesomeIcon icon={faLocationCrosshairs} />
              <span>920 Forestlac Ct, Saint Louis, Missouri, 63141.</span>
            </div>
          </div>
        </div>
  
        {/* Right Side - Form */}
        <form ref={form} onSubmit={sendEmail} className="  p-6 space-y-4 ">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              name='first_name'
              required
              className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              name='last_name'
              className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            name='email'
            required
            className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
          />
          <input
            type="tel"
            placeholder="Phone"
            name='phone'
            className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
          />
            <input
            type="text"
            placeholder="Subject"
            name='subject'
            required
            className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
          />
          <textarea
            placeholder="Message Us"
            rows={4}
            name='message'
            required
            className="w-full p-2 border border-[#645452] rounded-md focus:ring-2 focus:ring-[#843D86] outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-1/3 bg-[#645452] text-white py-2 rounded-full hover:bg-[#843D86] transition"
          >
            Submit
          </button>
        </form>
      </div>
      </div>
      <ToastContainer />
      </>
    );
  };
  
  export default ContactForm;
  

  