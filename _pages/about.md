---
layout: about
title: About
permalink: /
subtitle: Efficient Neural Rendering and Agentic System

profile:
  align: right
  image: hwme.png
  image_circular: false # crops the image to make it circular

selected_papers: true # includes a list of papers marked as "selected={true}"
social: false # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: false
  limit: 5

latest_posts:
  enabled: true
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<div class="intro-text">
  <p>
    I am a Computer Science Ph.D. candidate at <a class="org-link" href="https://www.rochester.edu/"><img class="org-logo" src="{{ '/assets/img/org_icons/rochester.png' | relative_url }}" alt="" width="55" height="72">&#8288;University of Rochester</a>, advised by <a href="https://yuhaozhu.com/">Yuhao Zhu</a>. Previously, I earned B.E. in Electronic Engineering from <a class="org-link" href="https://www.tsinghua.edu.cn/en/"><img class="org-logo" src="{{ '/assets/img/org_icons/tsinghua.png' | relative_url }}" alt="" width="72" height="72">&#8288;Tsinghua University</a>, where I worked on chip design and FPGA implementation, and M.Sc. in Intelligent Science from <a class="org-link" href="https://english.pku.edu.cn/"><img class="org-logo" src="{{ '/assets/img/org_icons/pku.png' | relative_url }}" alt="" width="72" height="72">&#8288;Peking University</a>, where I worked on embodied AI and robot learning with a focus on autonomous driving.
  </p>
  <p>
    I am the first author of <a href="https://horizon-lab.org/metasapiens/">MetaSapiens</a>, which won the <a href="{{ '/honors/' | relative_url }}"><img class="honor-icon" src="{{ '/assets/img/honors/trophy.svg' | relative_url }}" alt="" width="24" height="24">&#8288;ASPLOS 2025 Best Paper Award</a>. I was named a <a href="{{ '/honors/' | relative_url }}"><img class="honor-icon" src="{{ '/assets/img/honors/ribbon.svg' | relative_url }}" alt="" width="24" height="24">&#8288;DAC Young Fellow</a> in 2026. I was a Research Scientist Intern at <a class="org-link" href="https://www.meta.com/"><img class="org-logo" src="{{ '/assets/img/org_icons/meta.png' | relative_url }}" alt="" width="99" height="72">&#8288;Meta</a>, working on Transformer-based neural rendering, and a Research Intern at <a class="org-link" href="https://pixocial.com/"><img class="org-logo" src="{{ '/assets/img/org_icons/pixocial.png' | relative_url }}" alt="" width="72" height="72">&#8288;Pixocial</a>, working on video diffusion.
  </p>
  <p>
    <strong>Research.</strong> My current research focuses on <em>Efficient Neural Rendering</em> and <em>Agentic Systems</em>. I propose and evaluate methods for power &amp; compute efficient neural rendering (including NeRF, Gaussian splatting, and Transformer-based rendering such as LVSM and video diffusion).<br>I’m also interested in how agents can develop multimodal intelligence via recursive self-improvement (RSI) and how RSI and auto research can accelerate scientific discovery.
  </p>
  <p>My publications span (<sup class="lead-paper">★</sup> first or co-first author, <sup class="lead-paper">†</sup> second author):</p>
  <ul class="research-picks" aria-label="Selected publications by research area">
    <li><strong>Efficient Neural Rendering</strong> [<a href="https://arxiv.org/abs/2610.20254" title="GLoD-LVSM: Learning Geometry-Grounded Continuous-LoD Scene Representations for Large View Synthesis Models" aria-label="ICLR’27 — GLoD-LVSM: Learning Geometry-Grounded Continuous-LoD Scene Representations for Large View Synthesis Models">ICLR’27<sup class="lead-paper">★</sup></a>,
      <a href="https://horizon-lab.org/controlgs/" title="ControlGS: Conditioning Neural Gaussians for Downstream-Processing–Aware XR Rendering" aria-label="SIGGRAPH Asia’26 — ControlGS: Conditioning Neural Gaussians for Downstream-Processing–Aware XR Rendering">SIGGRAPH Asia’26<sup class="lead-paper">★</sup></a>,
      <a href="https://linwk20.github.io/controlhair-web/" title="ControlHair: Synergizing Physics Simulator and Video Diffusion for Controllable Dynamic Hair Rendering" aria-label="ECCV’26 — ControlHair: Synergizing Physics Simulator and Video Diffusion for Controllable Dynamic Hair Rendering">ECCV’26<sup class="lead-paper">★</sup></a>,
      <a href="https://seele-project.netlify.app/" title="SeeLe: A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices" aria-label="CVPR’26 (Highlight) — SeeLe: A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices">CVPR’26&nbsp;<span>(Highlight)</span></a>,
      <a href="https://powergs.netlify.app/" title="PowerGS: Display–Rendering Power Co-Optimization for Neural Rendering in Power-Constrained XR Systems" aria-label="SIGGRAPH Asia’25 — PowerGS: Display–Rendering Power Co-Optimization for Neural Rendering in Power-Constrained XR Systems">SIGGRAPH Asia’25<sup class="lead-paper">★</sup></a>,
      <a href="/assets/pdf/asplos25_vr.pdf" title="MetaSapiens: Real-Time Neural Rendering with Efficiency-Aware Pruning and Accelerated Foveated Rendering" aria-label="ASPLOS’25a (Best Paper Award) — MetaSapiens: Real-Time Neural Rendering with Efficiency-Aware Pruning and Accelerated Foveated Rendering">ASPLOS’25a (Best Paper Award)<sup class="lead-paper">★</sup></a>,
      <a href="https://arxiv.org/abs/2503.05197" title="StreamGrid: Streaming Point Cloud Analytics via Compulsory Splitting and Deterministic Termination" aria-label="ASPLOS’25b — StreamGrid: Streaming Point Cloud Analytics via Compulsory Splitting and Deterministic Termination">ASPLOS’25b<sup class="lead-paper">★</sup></a>,
      <a href="https://lumina-project.netlify.app/" title="Lumina: Real-Time Mobile Neural Rendering by Exploiting Computational Redundancy" aria-label="ISCA’25 — Lumina: Real-Time Mobile Neural Rendering by Exploiting Computational Redundancy">ISCA’25<sup class="lead-paper">†</sup></a>,
      <a href="https://doi.org/10.1145/3708468.3711886" title="Advancing Immersive Content Delivery with Dynamic 3D Gaussian Splatting" aria-label="HotMobile’25 — Advancing Immersive Content Delivery with Dynamic 3D Gaussian Splatting">HotMobile’25<sup class="lead-paper">★</sup></a>,
      <a href="/assets/pdf/taco24.pdf" title="Potamoi: Accelerating Neural Rendering via a Unified Streaming Architecture" aria-label="TACO’24 — Potamoi: Accelerating Neural Rendering via a Unified Streaming Architecture">TACO’24<sup class="lead-paper">★</sup></a>]</li>
    <li><strong>Agentic &amp; Multimodal AI</strong> [<a href="https://arxiv.org/abs/2605.00356" title="MemRouter: Memory-as-Embedding Routing for Long-Term Conversational Agents" aria-label="AAAI’27 — MemRouter: Memory-as-Embedding Routing for Long-Term Conversational Agents">AAAI’27<sup class="lead-paper">†</sup></a>,
      <a href="https://arxiv.org/abs/2609.09395" title="The Menu Is an Execution Prior: State-Path Tool Menus for Online Agents" aria-label="EMNLP Main’26 — The Menu Is an Execution Prior: State-Path Tool Menus for Online Agents">EMNLP Main’26<sup class="lead-paper">†</sup></a>,
      <a href="https://horizon-lab.org/gazeflow/" title="GazeFlow: From Human Gaze Behavior to Generative Egocentric Gaze Prediction" aria-label="NeurIPS’26a — GazeFlow: From Human Gaze Behavior to Generative Egocentric Gaze Prediction">NeurIPS’26a<sup class="lead-paper">†</sup></a>,
      <a href="https://arxiv.org/abs/2608.10316" title="UniMod: Enhancing Multi-Modal Medical Diagnosis through Cross-Modality and Within-Modality Alignment" aria-label="ACM MM’26 — UniMod: Enhancing Multi-Modal Medical Diagnosis through Cross-Modality and Within-Modality Alignment">ACM MM’26<sup class="lead-paper">†</sup></a>,
      <a href="https://linwk20.github.io/assets/pdf/iros24.pdf" title="OW3Det: Toward Open-World 3D Object Detection for Autonomous Driving" aria-label="IROS’24 — OW3Det: Toward Open-World 3D Object Detection for Autonomous Driving">IROS’24<sup class="lead-paper">†</sup></a>]</li>
    <li><strong>Perception &amp; XR Systems</strong> [<a href="https://horizon-lab.org/gazeflow/" title="GazeFlow: From Human Gaze Behavior to Generative Egocentric Gaze Prediction" aria-label="NeurIPS’26a — GazeFlow: From Human Gaze Behavior to Generative Egocentric Gaze Prediction">NeurIPS’26a<sup class="lead-paper">†</sup></a>,
      <a href="https://arxiv.org/abs/2609.38487" title="Multidimensional Observer Model and Perceptual Dimensions of Human Image Quality Assessment" aria-label="NeurIPS’26b — Multidimensional Observer Model and Perceptual Dimensions of Human Image Quality Assessment">NeurIPS’26b<sup class="lead-paper">†</sup></a>,
      <a href="https://horizon-lab.org/lowpowar/" title="LowPowAR: Power-Constrained Tone Mapping for Augmented Reality" aria-label="TVCG’26 — LowPowAR: Power-Constrained Tone Mapping for Augmented Reality">TVCG’26<sup class="lead-paper">★</sup></a>,
      <a href="https://horizon-lab.org/controlgs/" title="ControlGS: Conditioning Neural Gaussians for Downstream-Processing–Aware XR Rendering" aria-label="SIGGRAPH Asia’26 — ControlGS: Conditioning Neural Gaussians for Downstream-Processing–Aware XR Rendering">SIGGRAPH Asia’26<sup class="lead-paper">★</sup></a>,
      <a href="https://powergs.netlify.app/" title="PowerGS: Display–Rendering Power Co-Optimization for Neural Rendering in Power-Constrained XR Systems" aria-label="SIGGRAPH Asia’25 — PowerGS: Display–Rendering Power Co-Optimization for Neural Rendering in Power-Constrained XR Systems">SIGGRAPH Asia’25<sup class="lead-paper">★</sup></a>,
      <a href="/assets/pdf/asplos25_vr.pdf" title="MetaSapiens: Real-Time Neural Rendering with Efficiency-Aware Pruning and Accelerated Foveated Rendering" aria-label="ASPLOS’25a (Best Paper Award) — MetaSapiens: Real-Time Neural Rendering with Efficiency-Aware Pruning and Accelerated Foveated Rendering">ASPLOS’25a (Best Paper Award)<sup class="lead-paper">★</sup></a>,
      <a href="https://doi.org/10.1145/3708468.3711886" title="Advancing Immersive Content Delivery with Dynamic 3D Gaussian Splatting" aria-label="HotMobile’25 — Advancing Immersive Content Delivery with Dynamic 3D Gaussian Splatting">HotMobile’25<sup class="lead-paper">★</sup></a>]</li>
    <li><strong>Imaging Systems</strong> [<a href="https://63dac.conference-program.com/presentation/?id=RESEARCH2996&amp;sess=sess150" title="HoloCode: Hybrid Optical-Electronic Edge Encoding for Privacy-Preserving Cloud Training" aria-label="DAC’26a — HoloCode: Hybrid Optical-Electronic Edge Encoding for Privacy-Preserving Cloud Training">DAC’26a</a>,
      <a href="https://63dac.conference-program.com/presentation/?id=SSSN118&amp;sess=sess254" title="Invited Paper: A Quantitative Approach to Exploring Novel Image Sensor Architecture Towards Autonomous Edge Machine Vision" aria-label="DAC’26b — Invited Paper: A Quantitative Approach to Exploring Novel Image Sensor Architecture Towards Autonomous Edge Machine Vision">DAC’26b</a>,
      <a href="https://horizon-lab.org/pubs/dac25.pdf" title="SnapPix: Efficient-Coding–Inspired In-Sensor Compression for Edge Vision" aria-label="DAC’25 — SnapPix: Efficient-Coding–Inspired In-Sensor Compression for Edge Vision">DAC’25<sup class="lead-paper">★</sup></a>,
      <a href="/assets/pdf/wacv25.pdf" title="Private-Eye: In-Sensor Privacy Preservation Through Optical Feature Separation" aria-label="WACV’25 — Private-Eye: In-Sensor Privacy Preservation Through Optical Feature Separation">WACV’25<sup class="lead-paper">†</sup></a>]</li>
  </ul>
</div>

{% include profile_links.liquid %}
