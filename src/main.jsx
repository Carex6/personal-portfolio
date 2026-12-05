import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  { label: '经历', href: '#about' },
  { label: '项目', href: '#projects' },
  { label: '优势', href: '#strengths' },
  { label: '联系', href: '#contact' },
];

const experiences = [
  {
    period: '2023 - Now',
    title: 'Senior UI/UX Designer',
    place: 'Digital Product Studio',
    detail: '负责 B2B SaaS 与数据产品从体验策略、信息架构到高保真设计落地。',
  },
  {
    period: '2020 - 2023',
    title: 'Product Designer',
    place: 'Growth & Consumer Apps',
    detail: '参与移动端增长、会员体系和设计系统建设，提升核心路径转化效率。',
  },
  {
    period: '2016 - 2020',
    title: 'Visual / Interaction Designer',
    place: 'Design Foundation',
    detail: '建立视觉表达、交互规范和跨端组件意识，为复杂项目打底。',
  },
];

const projects = [
  {
    id: 'ai-workspace',
    index: '01',
    title: 'AI Workspace Dashboard',
    type: 'SaaS / Data Experience',
    summary: '面向团队协作的 AI 工作台，聚焦复杂信息层级、可视化监控与效率任务流。',
    imageClass: 'projectVisualOne',
    href: '#case-ai-workspace',
  },
  {
    id: 'finance-mobile',
    index: '02',
    title: 'Fintech Mobile Experience',
    type: 'Mobile App / UX Strategy',
    summary: '重构资产总览、交易确认与风险提示，减少关键任务中的认知负担。',
    imageClass: 'projectVisualTwo',
    href: '#case-finance-mobile',
  },
  {
    id: 'design-system',
    index: '03',
    title: 'Enterprise Design System',
    type: 'Design System / Web',
    summary: '建立深色主题、组件状态和设计交付规范，提高多团队协作一致性。',
    imageClass: 'projectVisualThree',
    href: '#case-design-system',
  },
];

const strengths = [
  {
    title: '复杂产品抽象',
    text: '能把散乱需求压缩成清晰的信息架构和可执行体验路径。',
  },
  {
    title: '视觉系统能力',
    text: '擅长建立克制、有辨识度的视觉语言，并沉淀为可复用组件。',
  },
  {
    title: '业务与用户平衡',
    text: '在转化目标、用户效率和品牌表达之间找到稳定的设计判断。',
  },
  {
    title: '跨职能协作',
    text: '能把设计意图转译给产品、研发与运营，推动方案落地。',
  },
];

function useHeroCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor((rect.width || window.innerWidth) * pixelRatio));
      height = Math.max(1, Math.floor((rect.height || window.innerHeight) * pixelRatio));
      canvas.width = width;
      canvas.height = height;
      if (reducedMotion) renderFrame();
    };

    const renderFrame = () => {
      frame += 1;
      const time = frame * 0.012;
      const gradient = ctx.createRadialGradient(
        width * (0.58 + Math.sin(time * 0.35) * 0.08),
        height * 0.22,
        width * 0.03,
        width * 0.52,
        height * 0.48,
        Math.max(width, height) * 0.9,
      );

      gradient.addColorStop(0, '#173d88');
      gradient.addColorStop(0.28, '#101c3e');
      gradient.addColorStop(0.62, '#090b15');
      gradient.addColorStop(1, '#03050b');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = '#78a8ff';
      ctx.lineWidth = pixelRatio;
      const gap = 54 * pixelRatio;
      const offset = (time * 34 * pixelRatio) % gap;
      for (let x = -gap; x < width + gap; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x + offset, 0);
        ctx.lineTo(x + offset + height * 0.28, height);
        ctx.stroke();
      }
      for (let y = -gap; y < height + gap; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y + offset * 0.5);
        ctx.lineTo(width, y + offset * 0.5 - width * 0.18);
        ctx.stroke();
      }
      ctx.restore();

      const scale = Math.min(width / (1440 * pixelRatio), 1);
      for (let i = 0; i < 38; i += 1) {
        const angle = i * 1.77 + time * (0.38 + (i % 5) * 0.02);
        const radius = (160 + (i % 9) * 42) * pixelRatio * Math.max(scale, 0.55);
        const x = width * 0.72 + Math.cos(angle) * radius;
        const y = height * 0.42 + Math.sin(angle * 0.74) * radius * 0.46;
        const dot = (1.2 + (i % 4) * 0.7) * pixelRatio;
        ctx.beginPath();
        ctx.fillStyle = i % 6 === 0 ? 'rgba(155, 121, 255, 0.55)' : 'rgba(124, 180, 255, 0.42)';
        ctx.arc(x, y, dot, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = '#9b79ff';
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.ellipse(
          width * 0.72,
          height * 0.42,
          (260 + i * 95 + Math.sin(time + i) * 10) * pixelRatio * Math.max(scale, 0.5),
          (82 + i * 28) * pixelRatio * Math.max(scale, 0.5),
          -0.22 + i * 0.06,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = () => {
      if (!isVisible) return;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          if (visible && !isVisible && !reducedMotion) {
            isVisible = true;
            tick();
          } else if (!visible) {
            isVisible = false;
            cancelAnimationFrame(rafId);
          }
        },
        { threshold: 0.02 },
      );
      observer.observe(canvas);
    }

    if (reducedMotion) {
      renderFrame();
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, [canvasRef]);
}

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="downloadIcon"
    >
      <path
        d="M8 2.25V10.25M8 10.25L4.75 7M8 10.25L11.25 7M2.75 12.75H13.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className={`siteHeader ${isScrolled ? 'isScrolled' : ''} ${menuOpen ? 'isMenuOpen' : ''}`}>
      <div className="siteHeaderBar">
        <a className="brand" href="#hero" aria-label="返回首页" onClick={() => setMenuOpen(false)}>
          <span className="brandMark" />
          <span>Portfolio</span>
        </a>

        <nav className="navLinks" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="headerActions">
          <a
            className="resumeButton"
            href="/resume.pdf"
            download="UI-UX-Designer-Resume.pdf"
            aria-label="下载 PDF 简历"
          >
            <DownloadIcon />
            <span>下载 PDF</span>
          </a>
          <a className="contactButton" href="mailto:hello@example.com">
            Contact
          </a>
          <button
            type="button"
            className="menuToggle"
            aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobileNavPanel" role="dialog" aria-label="移动端导航菜单">
          <nav className="mobileNavLinks" aria-label="移动端主导航">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobileNavActions">
            <a
              className="resumeButton"
              href="/resume.pdf"
              download="UI-UX-Designer-Resume.pdf"
              onClick={() => setMenuOpen(false)}
            >
              <DownloadIcon />
              <span>下载 PDF 简历</span>
            </a>
            <a className="contactButton" href="mailto:hello@example.com" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const canvasRef = useRef(null);
  useHeroCanvas(canvasRef);

  return (
    <section id="hero" className="hero sectionFull">
      <canvas ref={canvasRef} className="heroVideo" aria-hidden="true" />
      <div className="heroOverlay" />
      <div className="heroInner shell">
        <p className="eyebrow">UI/UX Designer · Digital Product Experience</p>
        <h1>
          Designing calm, precise interfaces for complex digital products.
        </h1>
        <p className="heroLead">
          我是一名 UI/UX 设计师，关注复杂产品的信息秩序、视觉系统与可落地的体验细节。
          这个网站先作为作品集框架，后续会替换为你的真实项目、履历和视觉素材。
        </p>
        <div className="heroActions">
          <a className="primaryButton" href="#projects">
            查看精选项目
          </a>
          <a className="ghostButton" href="#about">
            了解经历
          </a>
        </div>
      </div>
      <div className="heroMeta shell" aria-label="作品集摘要">
        <span>Product Strategy</span>
        <span>Interaction Design</span>
        <span>Design System</span>
        <span>Visual Direction</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about sectionPad">
      <div className="shell aboutGrid">
        <div className="portraitPanel" aria-label="人物占位图">
          <div className="portraitGlow" />
          <div className="portraitCard">
            <div className="portraitFigure">
              <span className="portraitHead" />
              <span className="portraitBody" />
            </div>
            <div className="portraitCaption">
              <span>Available for selected collaborations</span>
              <strong>UI/UX Designer</strong>
            </div>
          </div>
        </div>

        <div className="aboutContent">
          <p className="sectionKicker">Profile</p>
          <h2>把复杂系统设计得清晰、安静，并且经得起使用。</h2>
          <p>
            你可以在这里放置更完整的个人介绍：你服务过的行业、擅长的产品类型、
            设计方法、项目规模，以及你希望别人记住你的设计特质。
          </p>

          <div className="contactList" aria-label="联系方式">
            <a href="mailto:hello@example.com">hello@example.com</a>
            <a href="tel:+8613800000000">+86 138 0000 0000</a>
            <a href="https://www.behance.net/" target="_blank" rel="noreferrer">
              Behance / Portfolio
            </a>
          </div>

          <div className="timeline" aria-label="工作和教育履历">
            {experiences.map((item) => (
              <article className="timelineItem" key={`${item.period}-${item.title}`}>
                <span>{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="timelinePlace">{item.place}</p>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ className }) {
  return (
    <div className={`projectVisual ${className}`} aria-hidden="true">
      <div className="visualTopbar">
        <span />
        <span />
        <span />
      </div>
      <div className="visualLayout">
        <div className="visualSidebar">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="visualMain">
          <b />
          <em />
          <div className="visualChart">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [slideWidth, setSlideWidth] = useState(920);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const slideRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const metricsRef = useRef({ slideWidth: 920, gap: 24 });
  const touchStartXRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const applyHorizontalScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const maxIndex = Math.max(projects.length - 1, 0);
      const continuousIndex = progress * maxIndex;

      const { slideWidth: currentWidth, gap } = metricsRef.current;
      const stride = currentWidth + gap;
      const translateX = -(continuousIndex * stride + currentWidth / 2);

      track.style.transform = `translate3d(${translateX}px, 0, 0)`;

      if (progressFillRef.current) {
        const minFill = projects.length > 0 ? 1 / projects.length : 1;
        const fillScale = minFill + progress * (1 - minFill);
        progressFillRef.current.style.transform = `scaleX(${fillScale})`;
      }

      slideRefs.current.forEach((slideEl, idx) => {
        if (!slideEl) return;
        const offset = idx - continuousIndex;
        slideEl.style.setProperty('--offset', offset.toFixed(4));
        slideEl.style.setProperty('--abs-offset', Math.abs(offset).toFixed(4));
      });

      const roundedIndex = Math.min(maxIndex, Math.round(continuousIndex));
      if (roundedIndex !== activeIndexRef.current) {
        activeIndexRef.current = roundedIndex;
        setActiveProject(roundedIndex);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyHorizontalScroll);
      }
    };

    const updateLayout = () => {
      const viewportWidth = viewportRef.current?.clientWidth || window.innerWidth;
      const isNarrow = window.innerWidth <= 768;
      const gap = isNarrow ? 14 : 24;
      const nextWidth = isNarrow
        ? Math.max(260, Math.floor(viewportWidth - 28))
        : Math.min(920, Math.max(520, Math.floor(viewportWidth - 140)));

      metricsRef.current = { slideWidth: nextWidth, gap };
      setSlideWidth(nextWidth);
      scheduleUpdate();
    };

    updateLayout();
    applyHorizontalScroll();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', updateLayout);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', updateLayout);
    };
  }, []);

  const scrollToProject = (index) => {
    const section = sectionRef.current;
    if (!section) return;

    const targetIndex = (index + projects.length) % projects.length;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = projects.length <= 1 ? 0 : targetIndex / (projects.length - 1);

    window.scrollTo({
      top: sectionTop + scrollable * progress,
      behavior: 'smooth',
    });
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 42) {
      scrollToProject(activeProject + (delta < 0 ? 1 : -1));
    }
  };

  const totalCount = String(projects.length).padStart(2, '0');
  const scrollRunwayVh = 100 + Math.max(projects.length - 1, 1) * 95;

  return (
    <section
      id="projects"
      className="projects"
      ref={sectionRef}
      style={{ height: `${scrollRunwayVh}vh` }}
    >
      <div className="projectSticky">
        <div className="shell">
          <div className="sectionHeader">
            <p className="sectionKicker">Selected Work</p>
            <h2>精选项目</h2>
            <p>
              向下滚动鼠标即可横向切换浏览全部项目，浏览完最后一个项目后自动进入下一板块。
            </p>
          </div>

          <div
            className="projectSlider"
            style={{
              '--slide-width': `${slideWidth}px`,
              '--slide-gap': `${metricsRef.current.gap}px`,
            }}
          >
            <div className="projectSliderTop">
              <div>
                <span>
                  {projects[activeProject].index} / {totalCount}
                </span>
                <strong>{projects[activeProject].title}</strong>
              </div>
              <div className="projectControls" aria-label="项目滑动控制">
                <span className="scrollHint" aria-hidden="true">
                  上下滚动横向切换
                </span>
                <button type="button" onClick={() => scrollToProject(activeProject - 1)} aria-label="上一个项目">
                  Prev
                </button>
                <button type="button" onClick={() => scrollToProject(activeProject + 1)} aria-label="下一个项目">
                  Next
                </button>
              </div>
            </div>

            <div
              className="projectViewport"
              ref={viewportRef}
              aria-live="polite"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="projectTrack" ref={trackRef}>
                {projects.map((project, index) => {
                  const isActive = index === activeProject;

                  return (
                    <a
                      className={`projectSlide ${isActive ? 'isActive' : ''}`}
                      href={project.href}
                      key={project.id}
                      ref={(el) => {
                        slideRefs.current[index] = el;
                      }}
                      onClick={(event) => {
                        if (!isActive) {
                          event.preventDefault();
                          scrollToProject(index);
                        }
                      }}
                      style={{
                        '--offset': index,
                        '--abs-offset': Math.abs(index),
                      }}
                      aria-label={`${project.title} 项目详情`}
                    >
                      <ProjectVisual className={project.imageClass} />
                      <div className="projectText">
                        <span>{project.index}</span>
                        <p>{project.type}</p>
                        <h3>{project.title}</h3>
                        <small>{project.summary}</small>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="projectFooter">
              <div className="projectProgressTrack" aria-hidden="true">
                <div className="projectProgressFill" ref={progressFillRef} />
              </div>
              <div className="projectDots" aria-label="项目切换">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    className={index === activeProject ? 'isActive' : ''}
                    key={project.id}
                    onClick={() => scrollToProject(index)}
                    aria-label={`查看 ${project.title}`}
                  >
                    <span>{project.index}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="strengths sectionPad">
      <div className="shell">
        <div className="sectionHeader compact">
          <p className="sectionKicker">Capabilities</p>
          <h2>个人优势</h2>
        </div>
        <div className="strengthGrid">
          {strengths.map((strength, index) => (
            <article className="strengthCard" key={strength.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{strength.title}</h3>
              <p>{strength.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseDetails() {
  return (
    <section className="caseDetails sectionPad" aria-label="项目详情占位">
      <div className="shell caseGrid">
        {projects.map((project) => (
          <article id={`case-${project.id}`} className="caseBlock" key={project.id}>
            <span>{project.index}</span>
            <h3>{project.title}</h3>
            <p>
              这里是作品详情入口占位。后续可以扩展成独立路由，加入项目背景、目标用户、
              设计过程、关键页面、交互说明和结果复盘。
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact sectionFull">
      <div className="contactHalo" />
      <div className="shell contactInner">
        <p className="sectionKicker">Contact</p>
        <h2>让我们把下一个复杂问题，设计得更清楚。</h2>
        <div className="contactActions">
          <a className="primaryButton" href="mailto:hello@example.com">
            hello@example.com
          </a>
          <a className="ghostButton" href="#hero">
            回到顶部
          </a>
        </div>
        <footer>
          <span>UI/UX Designer Portfolio</span>
          <span>© 2026</span>
        </footer>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <About />
        <Projects />
        <Strengths />
        <CaseDetails />
        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
