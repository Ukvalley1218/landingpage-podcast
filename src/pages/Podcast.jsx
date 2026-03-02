import React, { useState, useEffect } from 'react'
import image from '../assets/image.webp'
import bgimg from '../assets/bg.webp'
import frame from '../assets/frame.png'
import { Award, BookOpen, Info, Key, Mic, Mic2Icon, Radio, Sparkles, Star, Target, TrendingUp, Users, X, Youtube } from 'lucide-react';
import about from '../assets/about.webp';
import img1 from '../assets/img1.webp'
import img2 from '../assets/img2.webp'
import img3 from '../assets/img3.webp'
import logo from '../assets/logo.webp'
import headphone from '../assets/headphone.png';
import { isValidPhoneNumber, parsePhoneNumberFromString } from "libphonenumber-js";
function Podcast() {
  const [showModal, setShowModal] = useState(false);
  const [price, setPrice] = useState(null);
const [currency, setCurrency] = useState("AED");
  const [country, setCountry] = useState("India");


  const topics = [
    { icon: Users, label: 'Leadership' },
    { icon: TrendingUp, label: 'Real Estate' },
    { icon: Sparkles, label: 'Empowerment' },
    { icon: Target, label: 'Innovation' }
  ];

  const [countryCodes, setCountryCodes] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+91"); // Default India
  const [loading, setLoading] = useState(false);

  const getCountryISO = (dialCode) => {
    const found = countryCodes.find(c => `+${c.phonecode}` === dialCode);
    return found?.iso || "IN"; // fallback
  };


  useEffect(() => {
    const fetchCountryCodes = async () => {
      try {
        const res = await fetch("https://drmamatajain.valleyhoster.com/api/getCountryCode");
        const data = await res.json();
        // console.log(data)
        setCountryCodes(data);
      } catch (error) {
        console.error("Failed to load country codes", error);
      }
    };
    const fetchPrice = async () => {
    try {
      const res = await fetch(
        "https://drmamatajain.valleyhoster.com/api/price/podcast"
      );
      const data = await res.json();

      if (data.status) {
        setPrice(data.product.ebook_discount_aed);
      }
    } catch (err) {
      console.error("Price fetch error", err);
    }
  };

  fetchPrice();
    fetchCountryCodes();
  }, [])

  const handlePhoneChange = (e) => {
    const onlyNums = e.target.value.replace(/[^0-9]/g, ""); // remove all non-numbers
    setFormData({ ...formData, phone: onlyNums });
  };
  const handleNameChange = (e) => {
    const onlyLetters = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setFormData({ ...formData, fullName: onlyLetters });
  };
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);


  const benefits = [
    {
      icon: Mic2Icon,
      title: 'Share Your Story',
      description: 'Reach a global audience across India & UAE with your unique journey and insights.'
    },
    {
      icon: Award,
      title: 'Build Credibility',
      description: 'Establish yourself as a thought leader and strengthen your personal brand.'
    },
    {
      icon: Users,
      title: 'Network with Leaders',
      description: 'Connect with industry pioneers, entrepreneurs, and changemakers.'
    },
    {
      icon: Radio,
      title: 'Multi-Platform Feature',
      description: 'Get featured on Spotify, YouTube, and all major podcast platforms.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Apply',
      description: 'Fill out the guest application form below'
    },
    {
      number: '02',
      title: 'Review',
      description: 'Our team reviews your profile and story'
    },
    {
      number: '03',
      title: 'Selection',
      description: 'Get shortlisted and scheduled for recording'
    },
    {
      number: '04',
      title: 'Record',
      description: 'Join Dr. Mamata for an inspiring conversation'
    }
  ];

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  bio: "",
  link: "",
  date: "",
  country: "Dubai",
  company:""
});



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };




    const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const { name, email, phone, company, q1, q2, q3 } = formData;

    /* ------------------ Basic Validation ------------------ */
    if (!name.trim()) return alert("Name is required");
    if (!email.trim()) return alert("Email is required");
    if (!phone.trim()) return alert("Phone number is required");
    if (!company.trim()) return alert("Company is required");

    if (!/^[a-zA-Z\s]{2,}$/.test(name)) {
      return alert("Name must contain only letters and spaces");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return alert("Please enter a valid email address");
    }

    /* ------------------ Phone Validation ------------------ */
    const fullNumber = selectedCountryCode + phone;
    const phoneObj = parsePhoneNumberFromString(fullNumber);

    if (!phoneObj || !phoneObj.isValid()) {
      return alert("Please enter a valid Contact number for your selected country.");
    }

    try {
      setLoading(true);



      /* ------------------ Create Payment ------------------ */
      const res = await fetch(
  "https://drmamatajain.valleyhoster.com/api/createPayment_podcast",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: formData.name,
      phone_code: selectedCountryCode,
      mobile: formData.phone,
      email: formData.email,
      date:formData.date,
      company_name:formData.company,
book_amount:price,

      bio: formData.bio,
      link: formData.link,

      reference: "podcast",
      form_currency: "AED",
      country:"Dubai",
      form_country: "Dubai",

      amount: price,
      currency: "AED",
    }),
  }
);

      const data = await res.json();
      console.log("📦 Payment API Response:", data);

      if (!data.success) {
        alert("Payment initiation failed!");
        return;
      }

     
      

      /* ================== STRIPE ================== */
      if (data.gateway === "stripe") {
        const stripe = window.Stripe(data.key);
        const result = await stripe.redirectToCheckout({
          sessionId: data.session_id,
        });

        if (result.error) {
          alert("Stripe Payment Failed: " + result.error.message);
        }
      }

    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);

    }
  };
  useEffect(() => {
   
    if (!window.Stripe) {
      const stripeScript = document.createElement("script");
      stripeScript.src = "https://js.stripe.com/v3/";
      document.body.appendChild(stripeScript);
    }
  }, []);


  const guests = [
    {
      initials: 'SJ',
      name: 'Sarah Johnson',
      title: 'Tech Entrepreneur',
      testimonial: '"An incredible platform to share authentic leadership stories that truly resonate."',
      rating: 5
    },
    {
      initials: 'RK',
      name: 'Rajesh Kumar',
      title: 'Real Estate Developer',
      testimonial: '"Dr. Mamata creates a space where meaningful conversations happen organically."',
      rating: 5
    },
    {
      initials: 'PS',
      name: 'Priya Sharma',
      title: 'Women Empowerment Advocate',
      testimonial: '"Being on The Mamata Show amplified my message and connected me with my tribe."',
      rating: 5
    }
  ];
  const links = [
    {
      id: 1,
      link: "About",
      src: "#about-book"
    },
    {
      id: 2,
      link: "Apply For Podcast",
      src: "#about-author"
    },
    {
      id: 3,
      link: "Participants Reviews",
      src: "#reader-reviews"
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs"
    },


  ]

  return (
    <div className='min-h-screen'>
      {/* hero  */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgimg})` }}
      >
        <div className="max-w-7xl mx-auto py-10 md:py-16 lg:py-20 px-6 md:px-10 grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 items-center">

          {/* LEFT COLUMN */}
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-[50px] max-w-3xl font-semibold leading-tight">
              Be Our Next Featured Guest <br />
              On{" "}
              <span className="relative inline-block">
                The Mamata Show
                <span className="absolute bottom-1 md:bottom-[-5px] left-0 w-full h-[4px] bg-[#E36414]"></span>
              </span>
            </h1>

            <p className="text-[#000000] text-base md:text-lg lg:text-[20px] mt-3 md:mt-4 max-w-xl">
              Join Dr. Mamata Dhiraj Jain in conversations on Leadership,
              Real Estate, and Empowerment.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-6">
              <button
                onClick={() => setShowModal(true)}
                className="text-white px-6 py-3 rounded-md font-semibold text-sm md:text-base"
                style={{
                  background: 'linear-gradient(0deg, #0F4C5C 51.93%, #20A0C2 138.48%)',
                  boxShadow:
                    '0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)',
                }}
              >
                Apply To Be A Guest
              </button>

              {/* <button
          onClick={() =>
            window.open("https://links.1xl.com/TheMamataShow.com")
          }
          className="border border-[#004E59] text-[#004E59] px-6 py-3 rounded-md font-semibold text-sm md:text-base"
        >
          Listen To The Show
        </button> */}
            </div>

            {/* STATS */}
            <div className="flex gap-8 md:gap-10 mt-8 md:mt-10">
              <div>
                <p className="text-xl md:text-2xl font-bold text-[#E36414]">50+</p>
                <p className="text-gray-600 text-xs md:text-sm">Episodes</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-[#E36414]">25K+</p>
                <p className="text-gray-600 text-xs md:text-sm">Listeners</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-[#E36414]">15+</p>
                <p className="text-gray-600 text-xs md:text-sm">Countries</p>
              </div>
            </div>

            {/* YOUTUBE */}
            <div className="mt-8">
              <p className="text-[#000000] text-xs md:text-sm mb-1">Available on:</p>
              <a
                href="https://www.youtube.com"
                className="inline-flex items-center gap-2 bg-[#0F4C5C33] shadow px-4 py-2 rounded-md text-sm md:text-base"
              >
                <svg width="24" height="17" viewBox="0 0 24 17" fill="none">
                  <path
                    d="M23.47 2.65153C23.3323 2.13903 23.0638 1.6718 22.6911 1.29637C22.3185 0.920939 21.8547 0.650402 21.346 0.5117C19.4835 0 11.9878 0 11.9878 0C11.9878 0 4.49177 0.0154888 2.62933 0.527189C2.1206 0.665899 1.65681 0.93645 1.28415 1.3119C0.911497 1.68735 0.642976 2.1546 0.505331 2.66711C-0.0580132 6.00081 -0.276545 11.0806 0.520799 14.2809C0.658459 14.7934 0.926986 15.2607 1.29964 15.6361C1.6723 16.0115 2.13608 16.2821 2.6448 16.4208C4.50724 16.9325 12.0031 16.9325 12.0031 16.9325C12.0031 16.9325 19.4989 16.9325 21.3612 16.4208C21.87 16.2821 22.3338 16.0116 22.7064 15.6361C23.0791 15.2607 23.3477 14.7935 23.4853 14.2809C24.0795 10.9425 24.2626 5.86585 23.47 2.65153Z"
                    fill="#FF0000"
                  />
                  <path d="M9.60156 12.0946L15.8198 8.46626L9.60156 4.83789V12.0946Z" fill="white" />
                </svg>
                Youtube
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN IMAGE */}
          <div className="flex justify-center relative">
            <img src={image} alt="Dr. Mamata" className="w-72 md:w-80 lg:w-96 h-auto" />

            {/* Headphone Icon */}
            <div className="absolute top-[-28px] right-[0px] md:top-[60px] md:right-[80px] lg:top-[70px] lg:right-[90px]">
              <img src={headphone} alt="" className="w-[45px] md:w-[55px] lg:w-[57px]" />
            </div>
          </div>
        </div>
      </section>


      {/* worked with  */}
      

      {/* about  */}
      <section>
        <div className="bg-[#E5E5E5] flex items-center justify-center px-4 pb-14 pt-10 sm:px-6 md:px-10 lg:px-4 lg:pb-20 lg:pt-12">
          <div className="max-w-5xl w-full">

            {/* Header Section */}
            <div className="text-center mb-10 sm:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-[40px] font-semibold text-[#0F4C5C] mb-4 sm:mb-6">
                About the Podcast
              </h1>

              <p className="text-gray-700 text-base sm:text-lg md:text-[18px] max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
                The Mamata Show features leaders and innovators shaping the world through vision,
                resilience, and purpose. Hosted by Dr. Mamata Dhiraj Jain, this podcast dives into
                leadership, innovation, and empowerment.
              </p>
            </div>

            {/* Topic Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {topics.map((topic, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-4 sm:p-6 mb-3 sm:mb-4 flex justify-center">
                    <topic.icon className="w-14 h-14 sm:w-[66px] sm:h-[66px] text-[#E36414] stroke-[1.5]" />
                  </div>

                  <h3 className="text-[#0F4C5C] text-lg sm:text-xl text-center font-medium">
                    {topic.label}
                  </h3>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* why */}

      <section id='about'>
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-8">
          <div className="max-w-6xl w-full">
            {/* Header */}
            <h1 className="text-3xl md:text-[40px] font-semibold text-[#0F4C5C] text-center mb-12">
              Why Be on The Mamata Show?
            </h1>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <benefit.icon className="w-10 h-10 text-orange-500 stroke-[2]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-[#0F4C5C] mb-4">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#4A5565] text-[18px] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* about  */}
      <section id='about-author' className="w-full bg-[#0A4A57] py-16 px-6 sm:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div className="flex justify-center lg:justify-start lg:h-[460px] ">
            <img
              src={about}
              alt="Host"
              className="rounded-xl shadow-lg w-full max-w-md object-cover"
            />
          </div>

          {/* Right Content — vertically centered */}
          <div className="text-white flex flex-col justify-center h-full">
            <h2 className="text-3xl sm:text-[36px] font-semibold mb-3">About the Host</h2>

            <h3 className="text-xl sm:text-[24px] font-semibold text-[#94D2BD] mb-5">
              Dr. Mamata Dhiraj Jain
            </h3>

            <p className="text-base sm:text-lg leading-relaxed mb-8">
              She is the Managing Director of 1XL Infra & Real Estate Development LLC,
              leading the charge in creating sustainable, community-driven urban spaces
              that empower individuals and contribute to global development.
            </p>

            {/* Quote Box */}
            <div className="bg-[#0C5C67] bg-opacity-50 border-l-4 border-orange-500 px-6 py-5 rounded-xl mb-8">
              <p className="text-orange-400 text-2xl mb-2"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M21.3301 4C20.623 4 19.9449 4.28089 19.4449 4.78087C18.9449 5.28085 18.6641 5.95897 18.6641 6.66605V14.6642C18.6641 15.3713 18.9449 16.0494 19.4449 16.5494C19.9449 17.0494 20.623 17.3302 21.3301 17.3302C21.6837 17.3302 22.0227 17.4707 22.2727 17.7207C22.5227 17.9707 22.6631 18.3097 22.6631 18.6633V19.9963C22.6631 20.7034 22.3822 21.3815 21.8823 21.8815C21.3823 22.3814 20.7042 22.6623 19.9971 22.6623C19.6435 22.6623 19.3045 22.8028 19.0545 23.0528C18.8045 23.3028 18.6641 23.6418 18.6641 23.9954V26.6614C18.6641 27.0149 18.8045 27.354 19.0545 27.604C19.3045 27.854 19.6435 27.9944 19.9971 27.9944C22.1183 27.9944 24.1527 27.1518 25.6526 25.6518C27.1526 24.1519 27.9952 22.1175 27.9952 19.9963V6.66605C27.9952 5.95897 27.7143 5.28085 27.2144 4.78087C26.7144 4.28089 26.0363 4 25.3292 4H21.3301Z" stroke="#E36414" stroke-width="2.66605" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M6.66605 4C5.95897 4 5.28085 4.28089 4.78087 4.78087C4.28089 5.28085 4 5.95897 4 6.66605V14.6642C4 15.3713 4.28089 16.0494 4.78087 16.5494C5.28085 17.0494 5.95897 17.3302 6.66605 17.3302C7.01959 17.3302 7.35865 17.4707 7.60864 17.7207C7.85863 17.9707 7.99907 18.3097 7.99907 18.6633V19.9963C7.99907 20.7034 7.71819 21.3815 7.2182 21.8815C6.71822 22.3814 6.0401 22.6623 5.33302 22.6623C4.97948 22.6623 4.64042 22.8028 4.39043 23.0528C4.14044 23.3028 4 23.6418 4 23.9954V26.6614C4 27.0149 4.14044 27.354 4.39043 27.604C4.64042 27.854 4.97948 27.9944 5.33302 27.9944C7.45426 27.9944 9.48862 27.1518 10.9886 25.6518C12.4885 24.1519 13.3312 22.1175 13.3312 19.9963V6.66605C13.3312 5.95897 13.0503 5.28085 12.5503 4.78087C12.0503 4.28089 11.3722 4 10.6651 4H6.66605Z" stroke="#E36414" stroke-width="2.66605" stroke-linecap="round" stroke-linejoin="round" />
              </svg></p>
              <p className="text-base sm:text-lg italic text-gray-200">
                "True success isn't measured by what we build, but by the lives we touch and
                the legacy we leave behind."
              </p>
            </div>

            <p className="text-base sm:text-lg leading-relaxed">
              From modest beginnings to industry leadership, Dr. Mamata's entrepreneurial
              spirit has shaped Dubai's real estate landscape through innovation,
              sustainability, and purpose-driven development.
            </p>
          </div>
        </div>
      </section>


      {/* professional  */}

      <section className="w-full py-16 px-6 sm:px-10 lg:px-20 bg-white">

        {/* Section Title */}
        <h2 className="text-center text-3xl sm:text-[40px] font-bold text-[#0F4C5C] mb-14">
          Professional Recognition & Achievements
        </h2>

        {/* === Achievements Grid === */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">

          {/* Card 1 */}
          <div className="bg-[#0047FF08] rounded-xl shadow-xl overflow-hidden">
            <img src={img1} alt="Published Author" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-xl mb-3">Published Author</h3>
              <ul className="list-disc pl-5 text-[#111111] space-y-2 text-[16px]">
                <li>Zindagi: A Collection of Poems</li>
                <li>The A to Z of Dubai Real Estate</li>
                <li>FDI and Property Market Evolution</li>
              </ul>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0047FF08] rounded-xl shadow-xl overflow-hidden">
            <img src={img2} alt="Award Winner" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-xl mb-3">Award Winner</h3>
              <ul className="list-disc pl-5 text-[#111111] space-y-2 text-[16px]">
                <li>Indo Global Award 2025</li>
                <li>Shakti Award 2025</li>
                <li>Industry Recognition</li>
              </ul>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0047FF08] rounded-xl shadow-xl overflow-hidden">
            <img src={img3} alt="Speaker & Host" className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-xl mb-3">Speaker & Host</h3>
              <ul className="list-disc pl-5 text-[#111111] space-y-2 text-[16px]">
                <li>TEDx Speaker</li>
                <li>The Mamata Show Podcast</li>
                <li>International Forums</li>
              </ul>
            </div>
          </div>
        </div>

        {/* === Divider Section Title === */}
        <h2 className="text-center text-3xl sm:text-[40px] font-bold text-[#0F4C5C] mb-14">
          Areas Of Expertise
        </h2>

        {/* === Expertise Cards === */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Expertise Card */}
          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#0F4C5C] p-3 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 7H22V13" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M22 7L13.5 15.5L8.5 10.5L2 17" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <h3 className="font-bold text-[20px]">Real Estate Leadership</h3>

            <p className="text-[#111111] text-[18px] leading-relaxed">
              Managing Director of 1XL Infra & Real Estate Development LLC,
              leading eco-friendly development in Dubai.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#0F4C5C] p-3 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M11.0194 2.81444C11.0622 2.58504 11.184 2.37786 11.3635 2.22876C11.543 2.07966 11.769 1.99805 12.0024 1.99805C12.2358 1.99805 12.4618 2.07966 12.6413 2.22876C12.8208 2.37786 12.9425 2.58504 12.9854 2.81444L14.0364 8.37244C14.111 8.76759 14.3031 9.13106 14.5874 9.41541C14.8718 9.69977 15.2352 9.8918 15.6304 9.96644L21.1884 11.0174C21.4178 11.0603 21.625 11.182 21.7741 11.3615C21.9232 11.5411 22.0048 11.7671 22.0048 12.0004C22.0048 12.2338 21.9232 12.4598 21.7741 12.6393C21.625 12.8189 21.4178 12.9406 21.1884 12.9834L15.6304 14.0344C15.2352 14.1091 14.8718 14.3011 14.5874 14.5855C14.3031 14.8698 14.111 15.2333 14.0364 15.6284L12.9854 21.1864C12.9425 21.4158 12.8208 21.623 12.6413 21.7721C12.4618 21.9212 12.2358 22.0028 12.0024 22.0028C11.769 22.0028 11.543 21.9212 11.3635 21.7721C11.184 21.623 11.0622 21.4158 11.0194 21.1864L9.96839 15.6284C9.89375 15.2333 9.70172 14.8698 9.41737 14.5855C9.13301 14.3011 8.76954 14.1091 8.37439 14.0344L2.81639 12.9834C2.587 12.9406 2.37981 12.8189 2.23071 12.6393C2.08162 12.4598 2 12.2338 2 12.0004C2 11.7671 2.08162 11.5411 2.23071 11.3615C2.37981 11.182 2.587 11.0603 2.81639 11.0174L8.37439 9.96644C8.76954 9.8918 9.13301 9.69977 9.41737 9.41541C9.70172 9.13106 9.89375 8.76759 9.96839 8.37244L11.0194 2.81444Z" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M20 2V6" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M22 4H18" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M4 22C5.10457 22 6 21.1046 6 20C6 18.8954 5.10457 18 4 18C2.89543 18 2 18.8954 2 20C2 21.1046 2.89543 22 4 22Z" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <h3 className="font-bold text-[20px]">PhD Expertise</h3>

            <p className="text-[#111111] text-[18px] leading-relaxed">
              Doctorate in FDI and Property Market Evolution, specializing in global
              real estate trends and investment strategies.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#0F4C5C] p-3 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M16 3.12695C16.8578 3.34932 17.6174 3.85022 18.1597 4.55102C18.702 5.25181 18.9962 6.11284 18.9962 6.99895C18.9962 7.88506 18.702 8.74609 18.1597 9.44689C17.6174 10.1477 16.8578 10.6486 16 10.871" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M22 20.9989V18.9989C21.9993 18.1126 21.7044 17.2517 21.1614 16.5512C20.6184 15.8508 19.8581 15.3505 19 15.1289" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="white" stroke-width="1.99997" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
            <h3 className="font-bold text-[20px]">Community Impact</h3>

            <p className="text-[#111111] text-[18px] leading-relaxed">
              Founder of Jainam Jivika Foundation, impacting 500+ lives through
              education, healthcare, and empowerment.
            </p>
          </div>

        </div>
      </section>

      {/* steps  */}
      <div className="bg-[#E5E5E5] flex items-center justify-center p-8 md:p-10 lg:px-4 lg:py-20">
        <div className="max-w-6xl w-full">

          {/* Header */}
          <div className="text-center mb-10 md:mb-16">
            <h1 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-[#0F4C5C] mb-3 md:mb-4">
              How It Works
            </h1>
            <p className="text-[#364153] text-base md:text-lg lg:text-xl px-4 md:px-0">
              Get featured on The Mamata Show in four simple steps
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="relative mb-10 md:mb-16">

            {/* Connecting Line - Desktop */}
            <div
              className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-[#E36414]"
              style={{ marginLeft: '12.5%', marginRight: '12.5%' }}
            ></div>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-4 relative">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center px-4">

                  {/* Number Circle */}
                  <div className="relative z-10 w-14 h-14 md:w-16 md:h-16 bg-[#E36414] rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                    <span className="text-white font-bold text-lg md:text-xl lg:text-2xl">
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-[#0F4C5C] mb-2 md:mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#4A5565] text-sm md:text-base lg:text-lg leading-relaxed max-w-[200px] md:max-w-[150px]">
                    {step.description}
                  </p>

                  {/* Connecting Line - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden w-0.5 h-10 bg-[#E36414] my-4"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button
              onClick={() => setShowModal(true)}
              className="hover:bg-teal-800 text-white font-semibold px-10 md:px-16 py-3 md:py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-base md:text-lg"
              style={{
                background: 'linear-gradient(0deg, #0F4C5C 51.93%, #20A0C2 138.48%)',
                boxShadow:
                  '0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)',
              }}
            >
              Apply Now to Get Featured
            </button>
          </div>
        </div>
      </div>


      {/* form  */}
     
      {/* featured  */}

      <div className="bg-[#E5E5E5] flex items-center justify-center px-6 py-8 md:p-10 lg:px-4 lg:py-20">
        <div className="max-w-5xl w-full">

          {/* Header */}
          <h1 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-[#0F4C5C] text-center mb-8 md:mb-12 px-4">
            Featured Guests Who Inspired Millions
          </h1>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {guests.map((guest, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform flex flex-col"
              >
                {/* Guest Info */}
                <div className="flex items-center gap-4 mb-4 md:mb-6">

                  {/* Avatar */}
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-500 rounded-full shadow-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-lg md:text-xl">
                      {guest.initials}
                    </span>
                  </div>

                  {/* Name & Title */}
                  <div>
                    <h3 className="text-[#0F4C5C] font-semibold text-base md:text-lg lg:text-xl">
                      {guest.name}
                    </h3>
                    <p className="text-gray-600 text-xs md:text-sm">
                      {guest.title}
                    </p>
                  </div>
                </div>

                {/* Testimonial */}
                <p className="text-[#364153] text-sm md:text-base lg:text-lg italic leading-relaxed mb-4 md:mb-6">
                  {guest.testimonial}
                </p>

                {/* Star Rating - pinned at bottom */}
                <div className="flex gap-1 mt-auto">
                  {[...Array(guest.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>


      {/* footer */}
      <footer className=" text-white"
        style={{
          background: 'linear-gradient(19deg, #0F4C5C 60.51%, #20A0C2 140.3%)',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-12">
          {/* Logo Section - Full Width */}
          <div className="mb-8">
            <img
              src={logo}
              alt="1XL Infra Logo"
              className="h-7 w-62"
            />

          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About the Book */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#E36414]">About the Podcast</h3>
              <p className="text-gray-200 text-[18px] leading-relaxed text-justify">
                The Mamata Show where bold voices, real stories, and unstoppable journeys inspire the next generation of leaders.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#E36414]">Quick Links</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.src}
                      className="text-white text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {link.link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#E36414]">Legal</h3>
              <ul className="space-y-3">
                {[
                  { name: "Privacy Policy", path: "/podcast/privacy-policy" },
                  { name: "Terms & Conditions", path: "/podcast/terms" },
                  { name: "Return Policy", path: "/podcast/return-policy" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.path}
                      className="text-gray-200 hover:text-white text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>


            {/* Connect With Us */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#E36414]">Connect With Us</h3>

              {/* Email */}
              <a
                href="mailto:support@1XL.com"
                className="flex items-center gap-2 text-gray-200 hover:text-white text-sm mb-6 group hover:bg-white/10"
                target="blank"
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="none" npm
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="break-all text-[18px]">
                  support@1XL.com
                </span>
              </a>

              <div className="flex flex-nowrap gap-2 pb-2">
                <a
                  href="https://www.instagram.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Instagram"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Instagram
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    LinkedIn
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Facebook"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Facebook
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@MamataJain1XL"
                  className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="YouTube"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    YouTube
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/MamataJain1XL"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="X"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    X
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.threads.com/@MamataJain1XL"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Threads"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Threads
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#fff"
                      d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                    />
                  </svg>
                </a>



                <a
                  href="https://www.pinterest.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Pinterest"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Pinterest
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 my-8"></div>

          {/* Copyright */}


          <p className="text-center text-gray-300 text-sm">
            © {new Date().getFullYear()}
            <a href="https://drmamatajain.com/" target="blank" className="hover:text-yellow-400 cursor-pointer"> Dr Mamata Dhiraj Jain. </a>
            All Rights Reserved.
          </p>

        </div>
      </footer>

       {/* ===================== MODAL ===================== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal Box */}
          <div className="relative bg-white w-full max-w-xl mx-4 rounded-2xl shadow-2xl animate-[fadeIn_0.3s_ease-out]">

            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A2540] to-[#1A4D6F] rounded-t-2xl px-6 py-5 text-white relative">
              <h2 className="text-xl font-semibold">Fill The Form</h2>
              

              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white text-gray-700 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your Name *"
                  className="modal-input"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address *"
                  className="modal-input"
                />
              </div>



              {/* Phone */}
              {/* Phone */}
              <div className="flex gap-2 items-center">

                {/* Country Code */}
                <div className="relative w-[90px] h-[44px] border bg-gray-100  border-gray-300 rounded-xl px-3 pr-8 flex items-center">

                  {/* Value */}
                  <span className="text-sm font-medium ">
                    {selectedCountryCode || "+91"}
                  </span>

                  {/* Arrow */}
                  <svg
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>

                  {/* Invisible Select */}
                  <select
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    value={selectedCountryCode}
                    onChange={(e) => setSelectedCountryCode(e.target.value)}
                  >
                    {countryCodes.map((code) => (
                      <option key={code.id} value={`+${code.phonecode}`}>
                        {code.nicename} (+{code.phonecode})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Phone Number */}
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Contact Number *"
                  minLength={7}
                  maxLength={15}
                  className="flex-1 h-[44px] border bg-gray-100 border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-[#0A2540]"
                />
              </div>

              {/* Company */}
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                placeholder="Company / Organization"
                className="modal-input"
              />


              {/* Questions */}
              {/* <textarea
  name="bio"
  value={formData.bio}
  onChange={handleChange}
  rows="4"
  placeholder="Write your questions here (max 3 questions)*"
  className="modal-input resize-none"
/> */}
{/* <input
  name="link"
  value={formData.link}
  onChange={handleChange}
  type="text"
  placeholder="Website / Profile Link *"
  className="modal-input"
/> */}


              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FFC400] text-[#08368B] py-3 rounded-md font-semibold shadow-md hover:brightness-95 transition disabled:opacity-60"
              >
                {loading ? "Redirecting to Payment..." : "Submit And Pay »"}
              </button>

              <p className="text-xs text-center text-gray-500">
                🔒 Secure Stripe payment • Answers in 24 hours
              </p>
            </form>
          </div>
        </div>
      )}


    </div>
  )
}

export default Podcast
