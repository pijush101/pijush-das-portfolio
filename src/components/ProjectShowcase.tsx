import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Sparkles, Code2, Play, RefreshCw, AlertTriangle, ShieldCheck, TrendingUp, BarChart2, DollarSign, Home, Activity, CheckCircle, Terminal } from 'lucide-react';

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<string>(PROJECTS[0].id);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  // Simulation state parameters
  // 1. Emotion detection parameters
  const [selectedVoiceClip, setSelectedVoiceClip] = useState<string>("clip-1");
  // 2. Fraud detection parameters
  const [fraudLocation, setFraudLocation] = useState<string>("New York");
  const [fraudAmount, setFraudAmount] = useState<number>(12500);
  const [fraudTime, setFraudTime] = useState<string>("02:14 AM");
  const [fraudMerchant, setFraudMerchant] = useState<string>("Unverified Online Vendor");
  // 3. Blinkit dashboard parameters
  const [blinkitSpeedTarget, setBlinkitSpeedTarget] = useState<number>(15);
  const [blinkitMinAov, setBlinkitMinAov] = useState<number>(350);
  const [blinkitCohort, setBlinkitCohort] = useState<string>("Returning");
  // 4. Ames housing parameters
  const [amesQuality, setAmesQuality] = useState<number>(8);
  const [amesSqft, setAmesSqft] = useState<number>(2450);
  const [amesNeighborhood, setAmesNeighborhood] = useState<string>("Somerset");
  // 5. Fullstack API endpoint
  const [activeApiEndpoint, setActiveApiEndpoint] = useState<string>("/api/v1/health");

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      
      if (activeProject === "emotion-detection") {
        if (selectedVoiceClip === "clip-1") {
          setSimulationResult({
            emotion: "MELANCHOLY / SADNESS",
            confidence: 91.4,
            mfcc: [0.12, -0.45, 0.88, -0.21, 0.05],
            spectrogramPeak: "240Hz",
            analysis: "Acoustic envelope shows reduced pitch variance and low fundamental frequency. MFCC coefficient patterns strongly align with clinical sad emotional markers."
          });
        } else if (selectedVoiceClip === "clip-2") {
          setSimulationResult({
            emotion: "AGITATION / ANGER",
            confidence: 94.8,
            mfcc: [0.85, 0.72, -0.45, 0.91, -0.38],
            spectrogramPeak: "680Hz",
            analysis: "High intensity, elevated pitch floor, and aggressive formant shifts. Spectral roll-off signature indicates high agitation levels."
          });
        } else if (selectedVoiceClip === "clip-3") {
          setSimulationResult({
            emotion: "STABLE / NEUTRAL",
            confidence: 97.2,
            mfcc: [0.02, 0.04, -0.11, 0.05, 0.12],
            spectrogramPeak: "180Hz",
            analysis: "Balanced energy distribution across voice frames. Zero significant harmonic deviation, matching baseline emotional calm."
          });
        } else {
          setSimulationResult({
            emotion: "EXUBERANCE / JOY",
            confidence: 90.6,
            mfcc: [0.55, -0.22, 0.61, -0.15, 0.44],
            spectrogramPeak: "410Hz",
            analysis: "Highly dynamic speech modulation with frequent pitch rises and expressive spectral centroid variations."
          });
        }
      } 
      
      else if (activeProject === "fraud-detection") {
        const isHighRiskAmount = fraudAmount >= 10000;
        const isHighRiskLocation = fraudLocation === "New York";
        const isHighRiskTime = fraudTime.includes("AM") && (parseInt(fraudTime.split(":")[0]) < 5 || parseInt(fraudTime.split(":")[0]) === 12);
        const isHighRiskMerchant = fraudMerchant === "Unverified Online Vendor";
        
        let score = 10;
        if (isHighRiskAmount) score += 35;
        if (isHighRiskLocation) score += 20;
        if (isHighRiskTime) score += 15;
        if (isHighRiskMerchant) score += 20;

        setSimulationResult({
          riskScore: score,
          isFlagged: score >= 60,
          scannedRecords: 104250,
          matchingPatterns: score >= 60 ? ["HIGH_VALUE_THRESHOLD", "GEOGRAPHIC_ANOMALY"] : ["STANDARD_BUYING_PROFILE"],
          recommendation: score >= 60 
            ? "REJECT & TRIGGER MULTI-FACTOR CHALLENGE" 
            : "APPROVE WITH STANDARD RISK MONITORING"
        });
      } 
      
      else if (activeProject === "blinkit-dashboard") {
        // Dynamic charts calculation based on dashboard controls
        const baseSales = 854000;
        const speedMultiplier = blinkitSpeedTarget < 20 ? 1.15 : 0.90;
        const aovMultiplier = blinkitMinAov > 400 ? 0.85 : 1.12;
        const finalSales = Math.round(baseSales * speedMultiplier * aovMultiplier);
        
        const customerSatisfaction = blinkitSpeedTarget < 20 ? "96.4%" : "82.1%";
        const returningRetention = blinkitCohort === "Returning" ? "78.2%" : "42.5%";

        setSimulationResult({
          calculatedRevenue: finalSales,
          customerSatisfaction,
          retentionRate: returningRetention,
          onTimeRatio: blinkitSpeedTarget < 20 ? "94.8%" : "72.4%",
          activeRiders: blinkitSpeedTarget < 20 ? 142 : 88,
        });
      } 
      
      else if (activeProject === "ames-housing") {
        // Base math for house estimation from Ames analysis:
        // Strongest predictors are Overall Quality (1-10) and Total SqFt.
        // Base price is $50,000. Each quality point is $25,000. Each SqFt is $95.
        // Neighborhood modifier: Somerset: +$45,000, North Ames: -$15,000, College Creek: +$15,000, Edwards: -$25,000
        const baseVal = 50000;
        const qualityVal = amesQuality * 24000;
        const sizeVal = amesSqft * 92;
        let neighborhoodMod = 0;
        if (amesNeighborhood === "Somerset") neighborhoodMod = 45000;
        if (amesNeighborhood === "North Ames") neighborhoodMod = -15000;
        if (amesNeighborhood === "College Creek") neighborhoodMod = 15000;
        if (amesNeighborhood === "Edwards") neighborhoodMod = -25000;

        const estimatedPrice = baseVal + qualityVal + sizeVal + neighborhoodMod;

        setSimulationResult({
          estimatedPrice,
          qualityDriverPercentage: Math.round((qualityVal / estimatedPrice) * 100),
          sizeDriverPercentage: Math.round((sizeVal / estimatedPrice) * 100),
          neighborhoodModText: neighborhoodMod >= 0 ? `+$${neighborhoodMod.toLocaleString()}` : `-$${Math.abs(neighborhoodMod).toLocaleString()}`,
          confidenceInterval: `±$${Math.round(estimatedPrice * 0.045).toLocaleString()} (Standard Error)`
        });
      } 
      
      else if (activeProject === "full-stack-web") {
        let endpointResponse = {};
        let latency = Math.round(Math.random() * 45) + 5; // 5-50ms

        if (activeApiEndpoint === "/api/v1/health") {
          endpointResponse = {
            status: "UP",
            uptime: "48293 seconds",
            databaseConnection: "ESTABLISHED",
            api_version: "1.0.4",
            server_node: "smarted-replica-3"
          };
        } else if (activeApiEndpoint === "/api/v1/students") {
          endpointResponse = {
            count: 3,
            students: [
              { id: "S101", name: "Aarav Sharma", course: "Data Analytics", enrolled: "2023-09-15" },
              { id: "S102", name: "Ananya Roy", course: "Full-Stack Python", enrolled: "2024-01-10" },
              { id: "S103", name: "Priya Sen", course: "IoT Application", enrolled: "2024-02-18" }
            ]
          };
        } else if (activeApiEndpoint === "/api/v1/courses") {
          endpointResponse = {
            active_programs: 4,
            syllabus_version: "2024.2",
            courses: [
              { code: "DA-101", title: "Data Structures & Pandas", duration: "12 Weeks" },
              { code: "FS-202", title: "RESTful Architecture & Node.js", duration: "16 Weeks" },
              { code: "IOT-301", title: "Microcontrollers & IoT Gateways", duration: "8 Weeks" }
            ]
          };
        }

        setSimulationResult({
          endpoint: activeApiEndpoint,
          status: 200,
          statusText: "OK",
          latencyMs: latency,
          response: JSON.stringify(endpointResponse, null, 2)
        });
      }
    }, 1200);
  };

  const project = PROJECTS.find(p => p.id === activeProject) || PROJECTS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 font-sans">
      
      {/* Sidebar navigation list */}
      <div className="space-y-3 lg:col-span-4">
        <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
          Select Masterwork
        </h3>
        <div className="space-y-2">
          {PROJECTS.map((proj) => {
            const isSelected = proj.id === activeProject;
            return (
              <button
                id={`project-select-${proj.id}`}
                key={proj.id}
                onClick={() => {
                  setActiveProject(proj.id);
                  setSimulationResult(null);
                  setIsSimulating(false);
                }}
                className={`w-full text-left rounded-xl p-4 transition-all duration-300 border ${
                  isSelected
                    ? 'bg-zinc-900 border-zinc-800 text-white dark:bg-white dark:border-white dark:text-black shadow-xs scale-[1.01]'
                    : 'bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-widest uppercase opacity-70">
                    {proj.technologies[0]} • {proj.technologies[1]}
                  </span>
                  {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-zinc-900 animate-pulse" />}
                </div>
                <h4 className="mt-1 font-display text-base font-semibold tracking-tight">
                  {proj.title}
                </h4>
                <p className="mt-1 font-sans text-xs opacity-85 line-clamp-1">
                  {proj.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main detail content & Interactive simulator container */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Project specs details */}
        <div className="rounded-2xl border bg-white p-6 shadow-xs border-zinc-100 dark:bg-zinc-950 dark:border-zinc-900">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] tracking-wider font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
                Product Specification File
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {project.title}
              </h2>
              <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {project.subtitle}
              </p>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>View Source Code</span>
              </a>
            )}
          </div>

          <div className="mt-6 border-t border-zinc-100 pt-6 dark:border-zinc-900">
            <h4 className="font-mono text-[10px] tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
              Core Engineering Achievements
            </h4>
            <ul className="mt-3 space-y-3.5">
              {project.description.map((desc, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle className="h-4 w-4 text-zinc-900 dark:text-white shrink-0 mt-0.5" />
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology tags */}
          <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-900">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-zinc-50 p-4 border border-zinc-100/80 dark:bg-zinc-900/50 dark:border-zinc-900">
            <span className="font-mono text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase block">
              Architectural Core Impact
            </span>
            <p className="mt-1.5 font-sans text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {project.impact}
            </p>
          </div>
        </div>

        {/* Dynamic Sandbox Simulator */}
        <div className="rounded-2xl border border-zinc-100 bg-zinc-50/50 p-6 dark:border-zinc-900/60 dark:bg-zinc-950">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
              <h3 className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                Live Functional Simulation: <span className="text-zinc-900 dark:text-white underline decoration-zinc-300 underline-offset-4">{project.detailsLabel}</span>
              </h3>
            </div>
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-white dark:text-zinc-950">
              Active Sandbox
            </span>
          </div>

          <p className="mt-2 font-sans text-xs text-zinc-500 dark:text-zinc-400">
            A beautiful, lightweight interactive mockup showing exactly how Pijush's backend algorithms and visual models execute when given realistic parameter inputs.
          </p>

          <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-900 dark:bg-zinc-900">
            
            {/* Project Specific Controls */}
            {activeProject === "emotion-detection" && (
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-zinc-400 block">
                  ACOUSTIC SIGNAL CONTROLS (MEL SPECTROGRAM FREQUENCIES)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "clip-1", label: "Clip 1: Melancholic Pitch" },
                    { id: "clip-2", label: "Clip 2: High-Freq Agitation" },
                    { id: "clip-3", label: "Clip 3: Balanced Monotone" },
                    { id: "clip-4", label: "Clip 4: Exuberant Intonation" },
                  ].map((clip) => (
                    <button
                      id={`simulation-voice-${clip.id}`}
                      key={clip.id}
                      onClick={() => setSelectedVoiceClip(clip.id)}
                      className={`rounded-lg py-2.5 px-3 text-xs font-medium text-left transition-all ${
                        selectedVoiceClip === clip.id
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-zinc-900'
                          : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {clip.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeProject === "fraud-detection" && (
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-zinc-400 block">
                  AUDIT PARAMETER CONSOLE (MySQL COMPATIBLE FILTERING)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Amount slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Transaction Amount:</span>
                      <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">${fraudAmount.toLocaleString()}</span>
                    </div>
                    <input
                      id="sim-fraud-amount"
                      type="range"
                      min="50"
                      max="25000"
                      step="50"
                      value={fraudAmount}
                      onChange={(e) => setFraudAmount(Number(e.target.value))}
                      className="w-full accent-zinc-900 dark:accent-white"
                    />
                  </div>

                  {/* Location Selector */}
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-500 block">Geographic Origin:</span>
                    <select
                      id="sim-fraud-location"
                      value={fraudLocation}
                      onChange={(e) => setFraudLocation(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <option value="New York">New York, USA (Identified High Risk)</option>
                      <option value="Kolkata">Kolkata, India</option>
                      <option value="London">London, UK</option>
                      <option value="Tokyo">Tokyo, Japan</option>
                      <option value="Chicago">Chicago, USA</option>
                    </select>
                  </div>

                  {/* Time Selector */}
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-500 block">Temporal Stamp:</span>
                    <select
                      id="sim-fraud-time"
                      value={fraudTime}
                      onChange={(e) => setFraudTime(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <option value="02:14 AM">02:14 AM (Late Night / High Anomaly)</option>
                      <option value="02:30 PM">02:30 PM (Midday)</option>
                      <option value="08:15 AM">08:15 AM (Morning)</option>
                      <option value="11:45 PM">11:45 PM (Night)</option>
                    </select>
                  </div>

                  {/* Merchant Vendor */}
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-500 block">Merchant Category:</span>
                    <select
                      id="sim-fraud-merchant"
                      value={fraudMerchant}
                      onChange={(e) => setFraudMerchant(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <option value="Unverified Online Vendor">Unverified Online Vendor</option>
                      <option value="Standard Retail Terminal">Standard Retail (Walmart/Target)</option>
                      <option value="Local Groceries Store">Local Groceries Store</option>
                      <option value="Utility Billing Terminal">Utility Billing Terminal</option>
                    </select>
                  </div>
                </div>

              </div>
            )}

            {activeProject === "blinkit-dashboard" && (
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-zinc-400 block">
                  KPI CONFIGURATION CONTROLS
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Delivery Speed */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Delivery Speed Target:</span>
                      <span className="font-mono font-semibold">{blinkitSpeedTarget} mins</span>
                    </div>
                    <input
                      id="sim-blinkit-speed"
                      type="range"
                      min="10"
                      max="40"
                      step="5"
                      value={blinkitSpeedTarget}
                      onChange={(e) => setBlinkitSpeedTarget(Number(e.target.value))}
                      className="w-full accent-zinc-900 dark:accent-white"
                    />
                  </div>

                  {/* Minimum Order Value */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">AOV Minimum Floor:</span>
                      <span className="font-mono font-semibold">₹{blinkitMinAov}</span>
                    </div>
                    <input
                      id="sim-blinkit-aov"
                      type="range"
                      min="100"
                      max="1000"
                      step="50"
                      value={blinkitMinAov}
                      onChange={(e) => setBlinkitMinAov(Number(e.target.value))}
                      className="w-full accent-zinc-900 dark:accent-white"
                    />
                  </div>

                  {/* Cohort filters */}
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-500 block">User Segment Focus:</span>
                    <select
                      id="sim-blinkit-cohort"
                      value={blinkitCohort}
                      onChange={(e) => setBlinkitCohort(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <option value="Returning">Returning Customers (High Retention)</option>
                      <option value="New">First-Time Registrants</option>
                      <option value="All">Complete Demographics Pool</option>
                    </select>
                  </div>
                </div>

              </div>
            )}

            {activeProject === "ames-housing" && (
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-zinc-400 block">
                  STATISTICAL REGRESSION INPUTS (KEY DRIVERS ONLY)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Overall Quality */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Overall Building Quality:</span>
                      <span className="font-mono font-bold text-zinc-900 dark:text-white">{amesQuality} / 10</span>
                    </div>
                    <input
                      id="sim-ames-quality"
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={amesQuality}
                      onChange={(e) => setAmesQuality(Number(e.target.value))}
                      className="w-full accent-zinc-900 dark:accent-white"
                    />
                  </div>

                  {/* SqFt */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Total Square Footage:</span>
                      <span className="font-mono font-bold text-zinc-900 dark:text-white">{amesSqft.toLocaleString()} sq ft</span>
                    </div>
                    <input
                      id="sim-ames-sqft"
                      type="range"
                      min="400"
                      max="6000"
                      step="100"
                      value={amesSqft}
                      onChange={(e) => setAmesSqft(Number(e.target.value))}
                      className="w-full accent-zinc-900 dark:accent-white"
                    />
                  </div>

                  {/* Neighborhood */}
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-500 block">Neighborhood Proximity:</span>
                    <select
                      id="sim-ames-neighborhood"
                      value={amesNeighborhood}
                      onChange={(e) => setAmesNeighborhood(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <option value="Somerset">Somerset (+ $45K Premium)</option>
                      <option value="College Creek">College Creek (+ $15K Premium)</option>
                      <option value="North Ames">North Ames (- $15K Penalty)</option>
                      <option value="Edwards">Edwards (- $25K Penalty)</option>
                    </select>
                  </div>

                  <div className="flex items-center text-xs text-zinc-500 leading-normal pl-1">
                    Based on findings, physical quality ranks as the #1 predictive parameter, followed immediately by total footage area and regional coefficients.
                  </div>
                </div>

              </div>
            )}

            {activeProject === "full-stack-web" && (
              <div className="space-y-4">
                <span className="font-mono text-[10px] text-zinc-400 block">
                  REST API INTERACTIVE SERVER ENDPOINTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { path: "/api/v1/health", label: "GET Health Engine" },
                    { path: "/api/v1/students", label: "GET Students Repository" },
                    { path: "/api/v1/courses", label: "GET Courses Syllabus" }
                  ].map((ep) => (
                    <button
                      id={`simulation-api-${ep.path.replace(/\//g, '-')}`}
                      key={ep.path}
                      onClick={() => setActiveApiEndpoint(ep.path)}
                      className={`rounded-lg py-2 px-3 text-xs font-mono transition-all border ${
                        activeApiEndpoint === ep.path
                          ? 'bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-950'
                          : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:border-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {ep.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Execute Button */}
            <div className="mt-5 border-t border-zinc-100 pt-5 flex justify-end dark:border-zinc-800">
              <button
                id="run-simulation-btn"
                onClick={runSimulation}
                disabled={isSimulating}
                className="flex items-center space-x-2 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 px-5 py-2.5 text-xs font-semibold transition-all hover:bg-zinc-800 dark:hover:bg-zinc-100 disabled:opacity-50"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing Signals...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Run Verification Simulation</span>
                  </>
                )}
              </button>
            </div>

            {/* Simulated Live Terminal Output */}
            <AnimatePresence mode="wait">
              {(isSimulating || simulationResult) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-[11px] text-zinc-300 shadow-inner"
                >
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
                    <div className="flex items-center space-x-1.5">
                      <Terminal className="h-3.5 w-3.5 text-white" />
                      <span className="font-bold text-zinc-400">PijushEngineTerminal@1.0.0</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 rounded-full bg-zinc-700" />
                      <div className="h-2 w-2 rounded-full bg-zinc-600" />
                      <div className="h-2 w-2 rounded-full bg-zinc-500" />
                    </div>
                  </div>

                  {isSimulating ? (
                    <div className="space-y-1.5 py-4 text-center">
                      <p className="animate-pulse text-white font-semibold">Loading model layers into tensor buffer...</p>
                      <p className="text-[10px] text-zinc-500">Mapping feature array arrays, performing vectorized regression calculation...</p>
                    </div>
                  ) : (
                    <div>
                      {activeProject === "emotion-detection" && (
                        <div className="space-y-1">
                          <p><span className="text-zinc-400">STATUS:</span> 200 OK</p>
                          <p><span className="text-zinc-400">ALGORITHM:</span> Custom Fractal CNN - MFCC Coefficient Extractor</p>
                          <p><span className="text-white font-bold">PREDICTED CLASS:</span> {simulationResult.emotion}</p>
                          <p><span className="text-zinc-300">CONFIDENCE:</span> {simulationResult.confidence}%</p>
                          <p><span className="text-zinc-500">MFCC ACCENT VECTOR:</span> [{simulationResult.mfcc.join(", ")}]</p>
                          <p><span className="text-zinc-500">MEL DOMINANT PEAK:</span> {simulationResult.spectrogramPeak}</p>
                          <p className="mt-2 text-zinc-400 border-t border-zinc-900 pt-2 leading-relaxed italic">
                            {simulationResult.analysis}
                          </p>
                        </div>
                      )}

                      {activeProject === "fraud-detection" && (
                        <div className="space-y-1">
                          <p><span className="text-zinc-400">SQL ENGINE:</span> MySQL Transaction Scanner</p>
                          <p><span className="text-zinc-500">EXHAUSTIVE RECORD SWEEP:</span> {simulationResult.scannedRecords.toLocaleString()} rows audited</p>
                          <p><span className="text-zinc-500">LOCATIONAL PROFILE:</span> {fraudLocation}</p>
                          <p><span className="text-zinc-500">TRANSACTION VALUE:</span> ${fraudAmount.toLocaleString()}</p>
                          <p><span className="text-zinc-500">TEMPORAL PROFILE:</span> {fraudTime} via {fraudMerchant}</p>
                          <p className="mt-2 border-t border-zinc-900 pt-2">
                            <span className="text-zinc-400">RISK REPORT VALUE:</span>{' '}
                            <span className={simulationResult.isFlagged ? 'text-rose-500 font-bold' : 'text-zinc-300 font-bold'}>
                              {simulationResult.riskScore} / 100
                            </span>
                          </p>
                          <p>
                            <span className="text-zinc-400">SECURITY ACTION:</span>{' '}
                            <span className={simulationResult.isFlagged ? 'text-rose-400 font-bold underline' : 'text-white font-semibold'}>
                              {simulationResult.recommendation}
                            </span>
                          </p>
                        </div>
                      )}

                      {activeProject === "blinkit-dashboard" && (
                        <div className="space-y-1">
                          <p><span className="text-zinc-300">METRICS MODEL:</span> Interactive Blinkit Performance Matrix</p>
                          <p><span className="text-zinc-500">TARGET DELIVERY WINDOW:</span> {blinkitSpeedTarget} minutes</p>
                          <p><span className="text-zinc-500">COHORT SELECTION:</span> {blinkitCohort} Customers</p>
                          <p className="mt-2 border-t border-zinc-900 pt-2"><span className="text-white font-bold">PREDICTED PROJECTED REVENUE:</span> ₹{simulationResult.calculatedRevenue.toLocaleString()}</p>
                          <p><span className="text-zinc-300">ON-TIME DELIVERY COEFFICIENT:</span> {simulationResult.onTimeRatio}</p>
                          <p><span className="text-zinc-300">USER SATISFACTION INDEX:</span> {simulationResult.customerSatisfaction}</p>
                          <p><span className="text-zinc-300">RETENTION RATIO:</span> {simulationResult.retentionRate}</p>
                          <p><span className="text-zinc-300">ESTIMATED ACTIVE TRANSIT FLIGHT:</span> {simulationResult.activeRiders} riders deployed</p>
                        </div>
                      )}

                      {activeProject === "ames-housing" && (
                        <div className="space-y-1">
                          <p><span className="text-zinc-400">MODEL:</span> Ordinary Least Squares (OLS) Ames Regression Model</p>
                          <p><span className="text-zinc-500">NEIGHBORHOOD COEFFICIENT:</span> Somerset Premium ({simulationResult.neighborhoodModText})</p>
                          <p><span className="text-zinc-500">QUALITY INDEX CONTRIBUTION:</span> {simulationResult.qualityDriverPercentage}% of val</p>
                          <p><span className="text-zinc-500">SQUARE FOOTAGE CONTRIBUTION:</span> {simulationResult.sizeDriverPercentage}% of val</p>
                          <p className="mt-2 border-t border-zinc-900 pt-2">
                            <span className="text-zinc-300 font-bold text-xs">PREDICTED SALE PRICE:</span>{' '}
                            <span className="text-white font-bold text-sm">${simulationResult.estimatedPrice.toLocaleString()} USD</span>
                          </p>
                          <p><span className="text-zinc-500">CONFIDENCE RANGE:</span> {simulationResult.confidenceInterval}</p>
                        </div>
                      )}

                      {activeProject === "full-stack-web" && (
                        <div className="space-y-1">
                          <p><span className="text-zinc-300">NETWORK REQUEST:</span> GET {simulationResult.endpoint}</p>
                          <p><span className="text-zinc-300">RESPONSE CODE:</span> {simulationResult.status} {simulationResult.statusText}</p>
                          <p><span className="text-zinc-400">RESOLVE LATENCY:</span> {simulationResult.latencyMs}ms</p>
                          <p className="mt-2 text-zinc-400 block border-t border-zinc-900 pt-2 font-mono text-[10px] whitespace-pre overflow-x-auto leading-normal">
                            {simulationResult.response}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

    </div>
  );
}
