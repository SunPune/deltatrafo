import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";

import TopBar from "../components/TopBar";
import Header from "../components/Header";
import RequirementForm from "../components/RequirementForm";
import Footer from "../components/Footer";

import "./Industries.css";

import industries from "../components/industriesData";

const industries1 = [
  {
    id: 1,
    title: "Transformer Manufacturers",
    description:"Insulation components for transformer manufacturing applications.",
    image: "/images/tm.jpg",
  },
  {
    id: 2,
    title: "Distribution Transformer Manufacturers",
    description:"Components supporting distribution transformer manufacturing requirements.",
    image: "/images/dtm.jpg",
  },
  {
    id: 3,
    title: "Power Transformer Manufacturers",
    description:"Insulation components for power transformer manufacturing applications.",
    image: "/images/ptm.jpg",
  },
  {
    id: 4,
    title: "Transformer Repair & Refurbishment",
    description:"Components for transformer repair and refurbishment requirements.",
    image: "/images/trr.jpg",
  },
  {
    id: 5,
    title: "Electrical Equipment Manufacturers",
    description:"Components for electrical equipment manufacturing applications.",
    image: "/images/eem.jpg",
  },
  {
    id: 6,
    title: "Power Transmission & Distribution",
    description:"Supporting insulation component requirements across power transmission and distribution projects.",
    image: "/images/ptd.jpg",
  },
];

const ManufacturingProcess = () => {

  const [industriesData, setIndustriesData] = useState(null);
    
    useEffect(() => {
  
      loadIndustriesData();

    }, []);

    const loadIndustriesData = async () => {

    try {

      const response = await fetch(
        `/api/home-data`
      );

      const result = await response.json();

      if (result.success) {

        setIndustriesData(
          result.data.industries
        );

      }

    } catch (error) {

      console.error(
        "Unable to load industries data:",
        error
      );

    }

  };
  
  const isMobile = window.innerWidth <= 480;

  const style = {
    backgroundImage: `url("${
      isMobile
        ? industriesData?.mob_image || industriesData?.image
        : industriesData?.image
    }")`,
  };

    return (
    <>
      <Helmet>
        <title>Industries We Serve | Delta Trafo</title>

        <meta
          name="description"
          content="Discover the industries served by Delta Trafo through specialized transformer insulation parts and electrical insulation components for diverse industrial applications."
        />

        <meta
          name="keywords"
          content="Transformer Industry, Electrical Industry, Industrial Insulation Components"
        />

        <meta property="og:title" content="Industries We Serve | Delta Trafo" />

        <meta
          property="og:description"
          content="Discover the industries served by Delta Trafo through specialized transformer insulation parts and electrical insulation components for diverse industrial applications."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:url"
          content="https://deltatrafom.com/industries"
        />

        <link
          rel="canonical"
          href="https://deltatrafom.com/industries"
        />
      </Helmet>

      <TopBar />

      <Header />

      <main className="industries-page">

        <section className="heading-section" style={style}>
          <div className="heading-overlay"></div>

          {!industriesData?.showText && (
          <div className="heading-content">
            <h1>{industriesData?.title}</h1>
            <h2>{industriesData?.subtitle}</h2>
            <p>
              {industriesData?.description}
            </p>
          </div>
          )}
        </section>


        <section className="industry-page-section">
          <div className="industry-container">

            {/* Header */}
            {/* <div className="industry-header">
              <p className="industry-intro">
                Thirteen sectors. One metallurgical standard. Specification-led
                copper and brass, batch after batch.
              </p>

              <a href="/contact" className="application-btn">
                DISCUSS YOUR APPLICATION
                <span>↗</span>
              </a>
            </div> */}

            {/* Cards */}
            <div className="industry-grid">
              {industries.map((industry, index) => (
                <div className="industry-card" key={index}>
                  
                  <div className="industry-image">
                    <img src={industry.image} alt={industry.title} />
                    <div className="image-overlay"></div>
                  </div>

                  <div className="industry-content">
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>


        <RequirementForm title="Looking for a Component for Your Application?" description="Share your application, drawing or component requirement with our team." />

        <Footer />
        
      </main>
    </>
  );
};

export default ManufacturingProcess;
