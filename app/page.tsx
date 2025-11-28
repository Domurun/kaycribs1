'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  // State for interactivity
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'

  // 1. Effect: Initialize Icons and Scroll Listener
  useEffect(() => {
    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Effect: Re-render icons when mobile menu opens/closes
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [isMobileMenuOpen]);

  // 3. Form Submission Handler
  async function handleSubmit(e) {
    e.preventDefault();
    setFormStatus('loading');

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      service: e.target.service.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus('success');
        e.target.reset();
        // Reset success message after 5 seconds
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error(error);
      setFormStatus('error');
    }
  }

  return (
    <div>
      {/* Navigation */}
      <nav
        id="navbar"
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div
              id="logo-container"
              className={`flex items-center gap-2 font-bold text-2xl transition-colors ${
                isScrolled ? 'text-green-600' : 'text-white'
              }`}
            >
              {/* SVG Logo */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                width="50"
                zoomAndPan="magnify"
                viewBox="0 0 37.5 30.000001"
                height="40"
                preserveAspectRatio="xMidYMid meet"
                version="1.0"
              >
                <defs>
                  <filter x="0%" y="0%" width="100%" height="100%" id="ddbdd7cd5d">
                    <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" colorInterpolationFilters="sRGB" />
                  </filter>
                  <filter x="0%" y="0%" width="100%" height="100%" id="71c8d6583c">
                    <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.2126 0.7152 0.0722 0 0" colorInterpolationFilters="sRGB" />
                  </filter>
                  <clipPath id="7d2f4fe52b">
                    <path d="M 0.363281 3.617188 L 36.652344 3.617188 L 36.652344 25.394531 L 0.363281 25.394531 Z M 0.363281 3.617188 " clipRule="nonzero" />
                  </clipPath>
                  <mask id="a0730e9887">
                    <g filter="url(#ddbdd7cd5d)">
                      <g filter="url(#71c8d6583c)" transform="matrix(0.201613, 0, 0, 0.201613, 0.362903, -3.578344)">
                        <image
                          x="0"
                          y="0"
                          width="180"
                          xlinkHref="data:image/png;base64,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"
                          height="180"
                          preserveAspectRatio="xMidYMid meet"
                        />
                      </g>
                    </g>
                  </mask>
                </defs>
                <g clipPath="url(#7d2f4fe52b)">
                  <g mask="url(#a0730e9887)">
                    <g transform="matrix(0.201613, 0, 0, 0.201613, 0.362903, -3.578344)">
                      <image
                        x="0"
                        y="0"
                        width="180"
                        xlinkHref="data:image/png;base64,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