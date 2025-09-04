import React from 'react';
import './About.css';

const About: React.FC = () => {
  const teamMembers = [
    {
      name: "John Smith",
      position: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "25+ years in industrial equipment and business leadership."
    },
    {
      name: "Sarah Johnson",
      position: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "Expert in automation and smart industrial solutions."
    },
    {
      name: "Michael Chen",
      position: "Head of Engineering",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Specialized in pump and motor system design."
    },
    {
      name: "Emily Davis",
      position: "Customer Success Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      description: "Ensuring exceptional customer experience and support."
    }
  ];

  const milestones = [
    { year: "1999", title: "Company Founded", description: "Started as a small industrial equipment supplier" },
    { year: "2005", title: "First Major Contract", description: "Secured partnership with leading manufacturing company" },
    { year: "2010", title: "Technology Integration", description: "Launched smart monitoring and automation solutions" },
    { year: "2015", title: "International Expansion", description: "Expanded operations to multiple countries" },
    { year: "2020", title: "Digital Transformation", description: "Launched comprehensive online platform and services" },
    { year: "2024", title: "Innovation Leader", description: "Recognized as industry leader in smart industrial solutions" }
  ];

  const values = [
    {
      icon: "🎯",
      title: "Excellence",
      description: "We strive for the highest quality in every product and service we deliver."
    },
    {
      icon: "🤝",
      title: "Integrity",
      description: "Honest, transparent, and ethical business practices guide everything we do."
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "Continuously advancing technology to solve complex industrial challenges."
    },
    {
      icon: "👥",
      title: "Collaboration",
      description: "Working closely with clients to understand and exceed their expectations."
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About Hablen Group</h1>
            <p>For over 25 years, we've been at the forefront of industrial innovation, providing cutting-edge solutions that power businesses worldwide.</p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="company-overview">
        <div className="container">
          <div className="overview-content">
            <div className="overview-text">
              <h2>Our Story</h2>
              <p>
                Founded in 1999, Hablen Group began as a small industrial equipment supplier with a vision to revolutionize how businesses approach their operational challenges. What started as a local enterprise has grown into a global leader in industrial solutions.
              </p>
              <p>
                Today, we serve over 500+ clients across multiple industries, from manufacturing and agriculture to water treatment and energy. Our commitment to innovation, quality, and customer satisfaction has made us a trusted partner for businesses seeking reliable industrial equipment and solutions.
              </p>
              <p>
                We believe that every business deserves access to cutting-edge technology and expert support. That's why we've built our company around the principles of excellence, integrity, and continuous innovation.
              </p>
            </div>
            <div className="overview-image">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop" alt="Industrial Facility" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To provide innovative, reliable, and efficient industrial solutions that empower businesses to achieve their operational goals while maintaining the highest standards of quality and service.</p>
            </div>
            <div className="vision-card">
              <div className="card-icon">🔮</div>
              <h3>Our Vision</h3>
              <p>To be the global leader in smart industrial solutions, setting new standards for innovation, sustainability, and customer satisfaction in the industrial equipment sector.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>The experts behind our success</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="position">{member.position}</p>
                  <p className="description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>Key milestones in our company's history</p>
          </div>
          <div className="timeline-container">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>99%</h3>
              <p>Client Satisfaction</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Countries Served</p>
            </div>
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Products Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Work With Us?</h2>
            <p>Let's discuss how we can help your business achieve its goals with our innovative industrial solutions.</p>
            <div className="cta-actions">
              <a href="/contact" className="btn btn-primary">Get in Touch</a>
              <a href="/products" className="btn btn-outline">View Products</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
