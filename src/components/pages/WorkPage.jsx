import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const projects = [
  {
    title: 'Imagify',
    description: 'A full-stack web application that generates high-quality images from text prompts using advanced AI models. Users can create accounts, purchase credits, and generate images based on their descriptions.',
    tech: ['React', 'Node.js', 'MongoDB', 'AI/ML'],
    image: '/images/projet1.png',
  },
  {
    title: 'Football Performance & Injury Prediction',
    description: 'An ML-powered system that analyzes player statistics, training data, and historical injury records to predict performance trends and injury risks for football players.',
    tech: ['Python', 'ML', 'Streamlit', 'Pandas'],
    image: '/images/projet3.png',
  },
  {
    title: 'Smart Traffic Management',
    description: 'An AI-powered traffic management system that uses computer vision and real-time data analysis to optimize traffic flow, detect vehicles, and reduce congestion at intersections.',
    tech: ['Python', 'OpenCV', 'YOLO', 'Deep Learning'],
    image: '/images/projet2.png',
  },
  {
    title: '3D Portfolio Website',
    description: 'An interactive portfolio website built with modern web technologies featuring 3D models, smooth animations, and a responsive design to showcase projects and skills.',
    tech: ['React', 'n8n', 'GSAP', 'Tailwind CSS'],
    image: '/images/projet4.png',
  },
  {
    title: 'RAG Chatbot',
    description: 'An intelligent chatbot leveraging Retrieval-Augmented Generation to provide accurate, context-aware responses by combining large language models with a custom knowledge base.',
    tech: ['Python', 'FastAPI', 'LangChain', 'Vector DB'],
    image: '/images/projet5.jpg',
  },
  {
    title: 'Cat vs Dog Classifier Game',
    description: 'An interactive animal classification game built with React and a CNN model using Keras, featuring real-time animal predictions, score tracking, streak bonuses, and a responsive user interface.',
    tech: ['Python', 'React', 'CNN', 'Tensorflow'],
    image: '/images/projet6.jpeg',
  },
];

const WorkPage = () => {
  const { isDark } = useTheme();

  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px 20px',
      paddingTop: '100px',
    }}>
      <style>{`
        @media (max-width: 768px) {
          .work-card-inner {
            flex-direction: column !important;
          }
          .work-card-image {
            width: 100% !important;
            min-height: 180px !important;
          }
          .work-card-content {
            padding: 24px 20px !important;
          }
        }
      `}</style>

      {/* Back button */}
      <div style={{ maxWidth: 1100, margin: '0 auto', marginBottom: 40 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: isDark ? '#d9ecff' : '#555',
            textDecoration: 'none',
            fontSize: '1rem',
            fontWeight: 500,
            padding: '8px 16px',
            borderRadius: 10,
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.25)';
            e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          ← Back to Home
        </Link>
      </div>

      {/* Page title */}
      <div style={{ maxWidth: 1100, margin: '0 auto', marginBottom: 48 }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: 700,
          color: isDark ? '#fff' : '#1c1c21',
          marginBottom: 12,
        }}>
          My Projects
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: isDark ? '#839cb5' : '#666',
          maxWidth: 600,
        }}>
          A collection of projects I've built — from AI-powered applications to interactive web experiences.
        </p>
      </div>

      {/* Project cards */}
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {projects.map((project, index) => (
          <div
            key={index}
            className="section-frame-outer"
            style={{ margin: 0 }}
          >
            <div
              className="section-frame-inner work-card-inner"
              style={{
                display: 'flex',
                flexDirection: 'row',
                overflow: 'hidden',
                background: isDark ? '#0e0e10' : '#ffffff',
              }}
            >
              {/* Image */}
              <div
                className="work-card-image"
                style={{
                  width: '40%',
                  minHeight: 220,
                  flexShrink: 0,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>

              {/* Content */}
              <div
                className="work-card-content"
                style={{
                  flex: 1,
                  padding: '32px 36px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <h2 style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                  fontWeight: 700,
                  color: isDark ? '#fff' : '#1c1c21',
                  marginBottom: 12,
                }}>
                  {project.title}
                </h2>
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: isDark ? '#839cb5' : '#666',
                  marginBottom: 20,
                }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: '4px 14px',
                        borderRadius: 20,
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        background: isDark ? 'rgba(100,160,255,0.12)' : 'rgba(60,120,220,0.1)',
                        color: isDark ? '#7eb8ff' : '#3c6ec0',
                        border: `1px solid ${isDark ? 'rgba(100,160,255,0.2)' : 'rgba(60,120,220,0.2)'}`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkPage;
