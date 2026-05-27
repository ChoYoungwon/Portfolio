/* ==========================================================================
   MINIMALIST RESUME-PORTFOLIO ACTIVE INTERACTION CONTROLLER (app.js) - ADAPTIVE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const mainLayoutWrapper = document.getElementById('main-layout-wrapper');
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineCards = document.querySelectorAll('.timeline-card');
    
    // Split-Pane Elements (Desktop Right-pane)
    const detailView = document.getElementById('detail-view');
    const detailContentArea = document.getElementById('detail-content-area');
    const desktopDetailClose = document.getElementById('desktop-detail-close');

    // Global Active State Tracker & Depth Tracker
    let activeProjectKey = null;
    let viewLevel = 'summary'; // 'summary' (Level 1) or 'report' (Level 2)
    
    // Viewport State Tracker (For layout clean-up on resize)
    let isDesktopState = window.innerWidth >= 1024;
    
    // Mobile sticky bar elements
    const mobileBackContainer = document.getElementById('mobile-back-container');
    const mobileBackBtn = document.getElementById('mobile-back-btn');
    
    // Fixed Mobile Return Button
    const mobileBackToMainBtn = document.getElementById('mobile-back-to-main-btn');

    /* ==========================================================================
       1. CORE STATE ROUTERS: toggleReport() & closeAll()
       ========================================================================== */

    /**
     * Toggles / Transitions view depth into the Level 2 Technical Report.
     * Accessible on both Desktop (Right pane) and Mobile (Full-screen overlay).
     */
    function toggleReport(projectKey, cardElement) {
        activeProjectKey = projectKey;
        viewLevel = 'report';

        const template = document.getElementById(`report-${projectKey}`);
        if (!template) return;

        const isCurrentlyDesktop = window.innerWidth >= 1024;

        if (isCurrentlyDesktop) {
            // ------------------------------------------------------------------
            // DESKTOP LEVEL 2 ROUTING
            // ------------------------------------------------------------------
            const container = document.getElementById('detail-view-container');
            if (!container) return;

            // Trigger smooth fade-out
            container.classList.add('view-transitioning');

            setTimeout(() => {
                const reportHtml = template.innerHTML;
                const backBtnHtml = `
                    <button class="back-to-summary-btn" id="back-summary-btn">
                        &larr; 요약본으로 돌아가기 (Back to Summary)
                    </button>
                `;

                container.innerHTML = `
                    ${backBtnHtml}
                    ${reportHtml}
                `;
                
                detailView.scrollTop = 0;

                // Trigger smooth fade-in
                container.classList.remove('view-transitioning');

                // Bind back to summary listener
                const backSummaryBtn = document.getElementById('back-summary-btn');
                if (backSummaryBtn) {
                    backSummaryBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        transitionToLevel1Summary();
                    });
                }
            }, 200);
        } else {
            // ------------------------------------------------------------------
            // MOBILE LEVEL 2 ROUTING (Full-screen Slide-in Overlay)
            // ------------------------------------------------------------------
            const reportHtml = template.innerHTML;
            
            // Inject template content directly into the right panel area
            detailContentArea.innerHTML = `
                <div class="detail-view-container view-fade-in" id="detail-view-container" style="padding: 20px 0;">
                    ${reportHtml}
                </div>
            `;
            
            detailView.scrollTop = 0;

            // Open the detail-pane viewport (Media queries will expand it to 100vw/100vh)
            mainLayoutWrapper.classList.add('is-detail-open');

            // Show the fixed Top-Left navigation return button with smooth fade-in
            if (mobileBackToMainBtn) {
                mobileBackToMainBtn.style.display = 'flex';
                mobileBackToMainBtn.style.opacity = '0';
                setTimeout(() => {
                    mobileBackToMainBtn.style.transition = 'opacity 0.25s ease';
                    mobileBackToMainBtn.style.opacity = '1';
                }, 50);
            }
        }
    }

    /**
     * Collapses all expanded accordions, hides the Technical Report overlay,
     * hides the fixed navigation button, and smooth scrolls to the top of the timeline.
     */
    function closeAll() {
        activeProjectKey = null;
        viewLevel = 'summary';

        // 1. Hide Desktop detail pane & Mobile full-screen overlay
        mainLayoutWrapper.classList.remove('is-detail-open');

        // 2. Hide Mobile Fixed Return Button
        if (mobileBackToMainBtn) {
            mobileBackToMainBtn.style.opacity = '0';
            setTimeout(() => {
                mobileBackToMainBtn.style.display = 'none';
            }, 250);
        }

        // 3. Clear Active Desktop Master Highlighting
        timelineCards.forEach(card => {
            card.classList.remove('active-master-card');
        });

        // 4. Collapse all Mobile Accordions
        timelineCards.forEach(card => {
            card.classList.remove('expanded-card');
            const inlineDetail = card.querySelector('.inline-detail');
            if (inlineDetail) {
                inlineDetail.style.maxHeight = '0';
            }
        });

        // 5. Clear Right Panel after transition finishes
        setTimeout(() => {
            if (!activeProjectKey && detailContentArea) {
                detailContentArea.innerHTML = '';
            }
        }, 400);

        // 6. Smooth Scroll back to the top of the project list
        const timelineHeader = document.getElementById('portfolio-timeline');
        if (timelineHeader) {
            timelineHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Bind fixed mobile back button click to closeAll()
    if (mobileBackToMainBtn) {
        mobileBackToMainBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAll();
        });
    }

    /* ==========================================================================
       2. RIGHT PANE NAV ROUTER (DESKTOP SPECIFIC 요약본 ⇄ 레포트)
       ========================================================================== */

    // Load Level 1: Project Summary inside desktop right pane
    function loadDesktopSummary(projectKey, cardElement) {
        activeProjectKey = projectKey;
        viewLevel = 'summary';

        // 1. Highlight selected master card
        timelineCards.forEach(c => {
            if (c === cardElement) {
                c.classList.add('active-master-card');
            } else {
                c.classList.remove('active-master-card');
            }
        });

        // 2. Fetch inline-detail node
        const inlineDetail = cardElement.querySelector('.inline-detail');
        if (!inlineDetail) return;

        const summaryInnerHtml = inlineDetail.querySelector('.detail-inner').innerHTML;

        // 3. Replace mobile document link with Desktop full report button
        const reportBtnHtml = `
            <button class="view-full-report-btn" id="view-report-btn">
                📄 상세 기술 레포트 분석 (Deep-Dive Spec) &rarr;
            </button>
        `;
        const desktopSummaryHtml = summaryInnerHtml.replace(
            /<div class="detail-action-row">[\s\S]*?<\/div>/, 
            `<div class="detail-action-row">${reportBtnHtml}</div>`
        );

        // 4. Set split layout open
        mainLayoutWrapper.classList.add('is-detail-open');

        // 5. Inject summary with dynamic container and fade-in transition
        detailContentArea.innerHTML = `
            <div class="detail-view-container" id="detail-view-container">
                ${desktopSummaryHtml}
            </div>
        `;
        detailView.scrollTop = 0;

        // 6. Bind full report trigger button
        const viewReportBtn = document.getElementById('view-report-btn');
        if (viewReportBtn) {
            viewReportBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleReport(projectKey, cardElement);
            });
        }
    }

    // Desktop Back transition from Level 2 to Level 1 Summary
    function transitionToLevel1Summary() {
        if (!activeProjectKey) return;
        
        const container = document.getElementById('detail-view-container');
        const card = document.querySelector(`.timeline-card[data-project="${activeProjectKey}"]`);
        
        if (!container || !card) return;
        
        viewLevel = 'summary';

        // 1. Trigger fade-out transition
        container.classList.add('view-transitioning');

        // 2. After fade-out finishes (200ms), restore Level 1 summary and fade back in
        setTimeout(() => {
            const inlineDetail = card.querySelector('.inline-detail');
            const summaryInnerHtml = inlineDetail.querySelector('.detail-inner').innerHTML;

            const reportBtnHtml = `
                <button class="view-full-report-btn" id="view-report-btn">
                    📄 상세 기술 레포트 분석 (Deep-Dive Spec) &rarr;
                </button>
            `;
            const desktopSummaryHtml = summaryInnerHtml.replace(
                /<div class="detail-action-row">[\s\S]*?<\/div>/, 
                `<div class="detail-action-row">${reportBtnHtml}</div>`
            );

            container.innerHTML = desktopSummaryHtml;
            detailView.scrollTop = 0;

            // Trigger fade-in transition
            container.classList.remove('view-transitioning');

            // 3. Re-bind Level 2 trigger button
            const viewReportBtn = document.getElementById('view-report-btn');
            if (viewReportBtn) {
                viewReportBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleReport(activeProjectKey, card);
                });
            }
        }, 200);
    }

    /* ==========================================================================
       3. CORE CLICK EVENT ROUTER (DESKTOP vs MOBILE CARD ACCORDIONS)
       ========================================================================== */
    accordionHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const card = header.parentElement;
            const projectKey = card.getAttribute('data-project');
            const isCurrentlyDesktop = window.innerWidth >= 1024;

            // ------------------------------------------------------------------
            // SCENARIO A: DESKTOP VIEWPORT (>= 1024px)
            // ------------------------------------------------------------------
            if (isCurrentlyDesktop) {
                if (activeProjectKey === projectKey) {
                    // Clicking the already active card: close/reset right pane
                    closeAll();
                } else {
                    // Activate and load project summary (always resets to Level 1 Summary)
                    loadDesktopSummary(projectKey, card);
                }
            } 
            // ------------------------------------------------------------------
            // SCENARIO B: MOBILE/SMALL SCREEN VIEWPORT (< 1024px)
            // ------------------------------------------------------------------
            else {
                // Ensure desktop detail views / overlays are cleared if shifting cards
                if (mainLayoutWrapper.classList.contains('is-detail-open')) {
                    closeAll();
                }

                const inlineDetail = card.querySelector('.inline-detail');
                const isExpanding = !card.classList.contains('expanded-card');

                // Collapse other mobile accordions first for a tidy timeline layout
                timelineCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.classList.remove('expanded-card');
                        const otherDetail = otherCard.querySelector('.inline-detail');
                        if (otherDetail) {
                            otherDetail.style.maxHeight = '0';
                        }
                    }
                });

                // Toggle active accordion
                if (isExpanding) {
                    card.classList.add('expanded-card');
                    inlineDetail.style.maxHeight = inlineDetail.scrollHeight + 'px';
                } else {
                    card.classList.remove('expanded-card');
                    inlineDetail.style.maxHeight = '0';
                }
            }
        });
    });

    // Intercept detailed report clicks inside accordions to route dynamically based on Viewport!
    const specDocButtons = document.querySelectorAll('.spec-doc-btn');
    specDocButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const card = btn.closest('.timeline-card');
            const projectKey = card.getAttribute('data-project');
            
            const isCurrentlyDesktop = window.innerWidth >= 1024;

            if (isCurrentlyDesktop) {
                // Desktop: Load summary first, then transition to report inside pane
                loadDesktopSummary(projectKey, card);
                toggleReport(projectKey, card);
            } else {
                // Mobile: Transition directly to Full-Screen Technical Report overlay
                toggleReport(projectKey, card);
            }
        });
    });

    /* ==========================================================================
       4. RIGHT PANE CLOSING HANDLERS (DESKTOP SPECIFIC)
       ========================================================================== */
    // Attach click listener to circular Close (X) button inside Desktop pane
    if (desktopDetailClose) {
        desktopDetailClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAll();
        });
    }

    /* ==========================================================================
       5. STATE CLEAN-UP ON RESIZE (PREVENT LAYOUT BREAKS)
       ========================================================================== */
    window.addEventListener('resize', () => {
        const isCurrentlyDesktop = window.innerWidth >= 1024;
        
        // Check if viewport has crossed the 1024px boundary
        if (isCurrentlyDesktop !== isDesktopState) {
            console.log("Viewport boundary crossed. Running responsive clean-up.");
            
            // Full Reset to avoid layout shifts or overlay locks
            closeAll();
            
            // Update active state tracker
            isDesktopState = isCurrentlyDesktop;
        }
    });

    /* ==========================================================================
       6. TECHNOLOGY TAG FILTERING
       ========================================================================== */
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            let isActiveProjectFilteredOut = false;

            timelineCards.forEach(card => {
                const cardTags = card.getAttribute('data-tags') || '';
                const hasMatchingTag = cardTags.split(' ').includes(filterValue);
                const projectKey = card.getAttribute('data-project');

                if (filterValue === 'all' || hasMatchingTag) {
                    card.classList.remove('filtered-out');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(8px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.classList.add('filtered-out');
                    card.classList.remove('expanded-card');
                    
                    const inlineDetail = card.querySelector('.inline-detail');
                    if (inlineDetail) {
                        inlineDetail.style.maxHeight = '0';
                    }
                    card.classList.remove('active-master-card');
                    
                    if (activeProjectKey === projectKey) {
                        isActiveProjectFilteredOut = true;
                    }
                }
            });

            if (isActiveProjectFilteredOut) {
                closeAll(); // Reset if active project gets filtered out
            }
        });
    });
});
