import React, { useState, useEffect } from "react"; // 🔽 useEffect added
import {
  FaUsers,
  FaBullhorn,
  FaLaptopCode,
  FaPalette,
  FaSearch,
  FaPhotoVideo,
  FaPenNib,
  FaHandshake,
  FaVideo,
  FaPenFancy,
  FaIdBadge,
  FaFilm,
  FaMicrophone,
  FaLightbulb,
  FaFileAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom"; // 🔽 useLocation added

const Services = ({ homeGrid = false }) => {

  /* ================= ALL SERVICES ================= */
  const services = [
    // -------- DIGITAL MARKETING (8) --------
    {
      key: "1",
      category: "digital",
      icon: <FaUsers size={34} className="text-orange-400" />,
      title: "Social Media Management",
      shortDesc: "Strategic content & growth across platforms.",
      fullDesc:
        (
          <div>
            <p>
              In <strong>Gahraaiyan Digital</strong>, we provide Social Media Services for you,
              to take advantage of this tool effectively and efficiently follow our digital services.
            </p>

            <p>
              We build and manage your brand’s social media presence across platforms like
              Instagram, Facebook, LinkedIn, and more. From visual content creation to
              strategic engagement—we manage it all.
            </p>

            <p className="font-semibold mt-4">Our work includes:</p>

            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Content Planning & Calendar</li>
              <li>Daily Posts (Static/Carousels/Infographics)</li>
              <li>Story Strategies</li>
              <li>Trending Reels Production & Publishing</li>
              <li>Hashtag Strategy & Engagement Boosting</li>
              <li>Campaign Promotions & Paid Promotions Coordination</li>
            </ul>
          </div>
        )
    },
    {
      key: "2",
      category: "digital",
      icon: <FaBullhorn size={34} className="text-orange-400" />,
      title: "Lead Generation",
      shortDesc: "High quality leads through paid & organic.",
      fullDesc: (
        <div>
          <p>
            We help your business generate high-quality leads using targeted strategies
            across paid campaigns and organic channels.
          </p>
          <p className="font-semibold mt-4">Our approach includes:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Audience Research & Segmentation</li>
            <li>Paid Ads (Google, Social Media)</li>
            <li>Landing Pages & Funnels</li>
            <li>Email Campaigns & Nurturing</li>
            <li>Analytics & Lead Optimization</li>
          </ul>
        </div>
      ),
    },
    {
      key: "3",
      category: "digital",
      icon: <FaLaptopCode size={34} className="text-orange-400" />,
      title: "Web Development",
      shortDesc: "Fast, modern & conversion focused websites.",
      fullDesc: (
        <div>
          <p>
            We create responsive, SEO-friendly, and conversion-optimized websites tailored
            to your brand.
          </p>
          <p className="font-semibold mt-4">Our services include:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Custom Web Design</li>
            <li>Landing Pages & Portfolios</li>
            <li>eCommerce Development</li>
            <li>Speed & SEO Optimization</li>
            <li>Maintenance & Support</li>
          </ul>
        </div>
      ),
    },
    {
      key: "4",
      category: "digital",
      icon: <FaSearch size={34} className="text-orange-400" />,
      title: "SEO",
      shortDesc: "Rank higher & drive organic traffic.",
      fullDesc: (
        <div>
          <p>
            Increase your website's visibility and drive organic traffic with our
            comprehensive SEO strategies.
          </p>
          <p className="font-semibold mt-4">Our approach includes:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Keyword Research & Targeting</li>
            <li>On-Page Optimization</li>
            <li>Technical SEO Audit</li>
            <li>Content Strategy & Optimization</li>
            <li>Backlink Building</li>
          </ul>
        </div>
      ),
    },
    {
      key: "5",
      category: "digital",
      icon: <FaHandshake size={34} className="text-orange-400" />,
      title: "Google My Business",
      shortDesc: "Local visibility & profile optimisation.",
      fullDesc: (
        <div>
          <p>
            Improve your local search ranking and visibility through optimized GMB profiles.
          </p>
          <p className="font-semibold mt-4">Our services include:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Profile Setup & Verification</li>
            <li>Optimized Business Info</li>
            <li>Post Updates & Promotions</li>
            <li>Customer Review Management</li>
            <li>Insights & Reporting</li>
          </ul>
        </div>
      ),
    },
    {
      key: "6",
      category: "digital",
      icon: <FaUsers size={34} className="text-orange-400" />,
      title: "LinkedIn Management",
      shortDesc: "Personal & business LinkedIn growth.",
      fullDesc: (
        <div>
          <p>
            Grow your personal or business brand on LinkedIn with our professional management.
          </p>
          <p className="font-semibold mt-4">Our services include:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Profile Optimization</li>
            <li>Content Posting & Engagement</li>
            <li>Connection & Network Growth</li>
            <li>Lead Generation & Outreach</li>
          </ul>
        </div>
      ),
    },
    {
      key: "7",
      category: "digital",
      icon: <FaPenNib size={34} className="text-orange-400" />,
      title: "Content Writing",
      shortDesc: "Blogs, captions & website content.",
      fullDesc: (
        <div>
          <p>
            Grow brand trust and visibility by collaborating with reliable
            influencers and creators.
          </p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Influencer Shortlisting</li>
            <li>Campaign Strategy & Creative</li>
            <li>Tracking & Engagement Metrics</li>
          </ul>
        </div>
      ),
    },
    {
      key: "8",
      category: "digital",
      icon: <FaHandshake size={34} className="text-orange-400" />,
      title: "Influencer & Creator Collaborations",
      shortDesc: "Reach the right audience via creators.",
      fullDesc: (
        <div>
          <p>
            Amplify your brand’s reach by partnering with influencers and creators who resonate with your target audience.
          </p>
          <p className="font-semibold mt-3">Our Influencer Services:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Strategy & creator matching</li>
            <li>Campaign planning & execution</li>
            <li>Performance tracking</li>
          </ul>
          <p className="mt-3">
            Genuine creator collaborations foster trust and expand reach organically.
          </p>
        </div>
      ),
    },

    // -------- BRANDING & CREATIVE --------
    {
      key: "9",
      category: "branding",
      icon: <FaVideo size={34} className="text-orange-400" />,
      title: "Video Editing",
      shortDesc: "High quality reels & promos.",
      fullDesc: (
        <div>
          <p>
            Professional video editing that transforms raw footage into engaging visual stories tailored for social and promotional use.
          </p>
          <p className="font-semibold mt-3">Our Video Editing Includes:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Reels & short format edits</li>
            <li>Promotional videos</li>
            <li>Color grading & sound design</li>
          </ul>
          <p className="mt-3">
            Quality editing ensures your message stands out and captures attention.
          </p>
        </div>
      ),
    },
    {
      key: "10",
      category: "branding",
      icon: <FaPenFancy size={34} className="text-orange-400" />,
      title: "Logo Making",
      shortDesc: "Unique & memorable logos.",
      fullDesc: (
        <div>
          <p>
            Custom logo design that visually represents your brand’s identity and values.
          </p>
          <p className="font-semibold mt-3">Our Logo Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Concept development & brainstorming</li>
            <li>Multiple design drafts</li>
            <li>Final logo in multiple formats</li>
            <li>Brand guideline recommendations</li>
          </ul>
          <p className="mt-3">
            A strong logo creates lasting impressions and brand recognition.
          </p>
        </div>
      ),
    },
    {
      key: "11",
      category: "branding",
      icon: <FaIdBadge size={34} className="text-orange-400" />,
      title: "Brand Identity & Design",
      shortDesc: "Complete brand system.",
      fullDesc: (
        <div>
          <p>
            Build a cohesive brand identity that communicates your story and values consistently.
          </p>
          <p className="font-semibold mt-3">Our Brand Identity Services:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Logo, typography & color palette design</li>
            <li>Stationery & brand assets</li>
            <li>Brand voice & messaging guidelines</li>
          </ul>
          <p className="mt-3">
            A strong identity ensures your brand is recognizable and memorable across all channels.
          </p>
        </div>
      ),
    },
    {
      key: "12",
      category: "branding",
      icon: <FaFilm size={34} className="text-orange-400" />,
      title: "2D Animation",
      shortDesc: "Explainer & animated videos.",
      fullDesc: (
        <div>
          <p>
            Creative 2D animations that simplify complex ideas and engage your audience visually.
          </p>
          <p className="font-semibold mt-3">Our Animation Services:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Explainer videos & infographics</li>
            <li>Promotional & marketing animations</li>
            <li>Storyboarding & motion graphics</li>
          </ul>
          <p className="mt-3">
            Animation adds personality to your brand and helps explain your message effectively.
          </p>
        </div>
      ),
    },
    {
      key: "13",
      category: "branding",
      icon: <FaMicrophone size={34} className="text-orange-400" />,
      title: "Voiceover Services",
      shortDesc: "Professional voiceovers.",
      fullDesc: (
        <div>
          <p>
            Studio-quality voiceovers for ads, videos, and presentations to enhance your brand storytelling.
          </p>
          <p className="font-semibold mt-3">Our Voiceover Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Male & female professional voice actors</li>
            <li>Script adaptation & recording</li>
            <li>High-quality audio editing</li>
          </ul>
          <p className="mt-3">
            Clear and professional voiceovers help deliver your message effectively.
          </p>
        </div>
      ),
    },
    {
      key: "14",
      category: "branding",
      icon: <FaLightbulb size={34} className="text-orange-400" />,
      title: "Digital Invitation",
      shortDesc: "Creative digital invites.",
      fullDesc: (
        <div>
          <p>
            Custom digital invitations that are visually appealing and perfectly match your event or brand theme.
          </p>
          <p className="font-semibold mt-3">Our Invitation Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Animated & static digital invites</li>
            <li>Brand-aligned design & layout</li>
            <li>Delivery in multiple formats</li>
          </ul>
          <p className="mt-3">
            Make your events memorable with professional digital invitations.
          </p>
        </div>
      ),
    },
    {
      key: "15",
      category: "branding",
      icon: <FaPalette size={34} className="text-orange-400" />,
      title: "Graphic Designing",
      shortDesc: "Posts, banners & creatives.",
      fullDesc: (
        <div>
          <p>
            Stunning graphic designs to represent your brand across social media, websites, and print.
          </p>
          <p className="font-semibold mt-3">Our Graphic Design Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Social media creatives & banners</li>
            <li>Print materials like flyers & brochures</li>
            <li>Brand-aligned visual assets</li>
          </ul>
          <p className="mt-3">
            High-quality graphics make your brand visually compelling and professional.
          </p>
        </div>
      ),
    },
    {
      key: "16",
      category: "branding",
      icon: <FaFileAlt size={34} className="text-orange-400" />,
      title: "Brochure & Company Profile Design",
      shortDesc: "Professional corporate designs.",
      fullDesc: (
        <div>
          <p>
            Create impactful brochures and company profiles that reflect your corporate identity.
          </p>
          <p className="font-semibold mt-3">Our Brochure & Profile Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Corporate brochure design</li>
            <li>Company profile creation</li>
            <li>Visually appealing layouts & infographics</li>
          </ul>
          <p className="mt-3">
            Present your business professionally to clients, investors, and partners.
          </p>
        </div>
      ),
    },

    // -------- MEDIA & EVENT --------
    {
      key: "17",
      category: "production",
      icon: <FaPhotoVideo size={34} className="text-orange-400" />,
      title: "Ad Shoot",
      shortDesc: "Complete ad production.",
      fullDesc: (
        <div>
          <p>
            End-to-end advertising production services from concept to post-production.
          </p>
          <p className="font-semibold mt-3">Our Ad Production Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Concept development & scripting</li>
            <li>Video shoot & cinematography</li>
            <li>Editing, color grading & sound design</li>
            <li>Final ad delivery for digital platforms</li>
          </ul>
          <p className="mt-3">
            Professional ad production ensures your message resonates and converts.
          </p>
        </div>
      ),
    },
    {
      key: "18",
      category: "production",
      icon: <FaCalendarAlt size={34} className="text-orange-400" />,
      title: "Event Shows",
      shortDesc: "Event coverage & management.",
      fullDesc: (
        <div>
          <p>
            Complete event coverage and management services to ensure seamless execution.
          </p>
          <p className="font-semibold mt-3">Our Event Services Include:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Event planning & scheduling</li>
            <li>Professional photography & videography</li>
            <li>On-site coordination & management</li>
            <li>Post-event editing & highlight reels</li>
          </ul>
          <p className="mt-3">
            Deliver a memorable experience for your audience while maintaining brand excellence.
          </p>
        </div>
      ),
    },
  ];

  /* ================= HOME PAGE FIX (ONLY 6) ================= */
  const homeServicesKeys = ["1", "2", "3", "4", "17", "15"];

  const [activeFilter, setActiveFilter] = useState("digital");
  const [expandedService, setExpandedService] = useState(null);

  /* ================= 🔽 ADDED: READ CATEGORY FROM URL ================= */
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("category");

    if (categoryFromUrl) {
      setActiveFilter(categoryFromUrl);
      setExpandedService(null);
    }
  }, [location.search]);
  /* ================= 🔼 ADDED END ================= */

  const visibleServices = homeGrid
    ? services.filter((s) => homeServicesKeys.includes(s.key))
    : services.filter((s) => s.category === activeFilter);

  return (
    <div className="bg-linear-to-br from-orange-50 via-white to-orange-100">
      <section className="py-24 text-center">
        <h1 className="text-3xl md:text-5xl font-bold">Our Services</h1>
        <p className="text-gray-600 mt-2">
          Complete digital solutions under one roof
        </p>

        {!homeGrid && (
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            {["digital", "branding", "production"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveFilter(cat);
                  setExpandedService(null);
                }}
                className={`px-5 py-2 rounded-full font-semibold ${
                  activeFilter === cat
                    ? "bg-orange-500 text-white"
                    : "bg-orange-200"
                }`}
              >
                {cat === "digital"
                  ? "Digital Marketing"
                  : cat === "branding"
                  ? "Branding & Creative"
                  : "Media Productions & Event Management"}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-3 pb-20">
        <div className="grid gap-6 grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((s) => {
            const isOpen = expandedService === s.key;
            return (
              <div
                key={s.key}
                onClick={() =>
                  !homeGrid &&
                  setExpandedService(isOpen ? null : s.key)
                }
                className={`cursor-pointer rounded-2xl border border-orange-400 bg-white p-6 transition
hover:border-orange-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-400/40
${isOpen ? "col-span-2 md:col-span-2 lg:col-span-3" : ""}`}
              >
                <div className="mb-4 h-14 w-14 rounded-xl bg-orange-100 flex items-center justify-center">
                  {s.icon}
                </div>

                <h3 className="font-semibold text-lg">{s.title}</h3>

                {!homeGrid && !isOpen && (
                  <p className="text-sm text-gray-600 mt-2">
                    {s.shortDesc}
                  </p>
                )}

                {isOpen && !homeGrid && (
                  <div className="mt-4 text-gray-700">
                    {s.fullDesc}

                    <Link
                      to="/contact"
                      className="inline-block mt-3 font-semibold text-orange-500 hover:underline"
                    >
                      Contact us for this service →
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {homeGrid && (
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold"
            >
              View All Services →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default Services;
