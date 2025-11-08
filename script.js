// Pre-fed technology scenarios (software and mechanical issues)
const scenarios = {
    'computer': {
        issue: 'Computer Overheating and Performance Degradation',
        recommendations: [
            {
                title: 'Clean Internal Components (Mechanical)',
                description: 'Dust buildup on fans and heat sinks can cause overheating. Power down, open case, and clean with compressed air.',
                priority: 'high',
                estimatedTime: '30 minutes',
                difficulty: 'Low',
                tools: ['Compressed air', 'Anti-static brush', 'Screwdriver set']
            },
            {
                title: 'Update Thermal Management Drivers (Software)',
                description: 'Outdated thermal management drivers may not properly control fan speeds. Update chipset and thermal drivers from manufacturer.',
                priority: 'medium',
                estimatedTime: '20 minutes',
                difficulty: 'Low',
                tools: ['Internet connection', 'Manufacturer support site']
            },
            {
                title: 'Check Thermal Paste and CPU Cooler (Mechanical)',
                description: 'Dried or insufficient thermal paste can cause CPU overheating. Inspect and replace thermal paste if needed.',
                priority: 'high',
                estimatedTime: '1 hour',
                difficulty: 'High',
                tools: ['Thermal paste', 'Isopropyl alcohol', 'CPU cooler', 'Thermal paste applicator']
            },
            {
                title: 'Optimize Background Processes (Software)',
                description: 'Excessive background processes can cause overheating. Review Task Manager and disable unnecessary startup programs.',
                priority: 'medium',
                estimatedTime: '15 minutes',
                difficulty: 'Low',
                tools: ['Task Manager', 'System Configuration utility']
            }
        ]
    },
    'printer': {
        issue: 'Printer Paper Jams and Driver Errors',
        recommendations: [
            {
                title: 'Clear Paper Path and Check Rollers (Mechanical)',
                description: 'Physical obstructions or worn rollers cause paper jams. Power off, remove paper, inspect and clean paper path.',
                priority: 'high',
                estimatedTime: '30 minutes',
                difficulty: 'Medium',
                tools: ['Compressed air', 'Lint-free cloth', 'Isopropyl alcohol']
            },
            {
                title: 'Reinstall Printer Drivers (Software)',
                description: 'Corrupted or outdated drivers can cause communication errors. Uninstall current drivers and reinstall latest version.',
                priority: 'high',
                estimatedTime: '20 minutes',
                difficulty: 'Low',
                tools: ['Internet connection', 'Manufacturer driver package', 'USB cable']
            },
            {
                title: 'Check Print Head Alignment (Mechanical)',
                description: 'Misaligned print heads cause poor print quality. Run printer calibration utility and adjust if necessary.',
                priority: 'medium',
                estimatedTime: '15 minutes',
                difficulty: 'Low',
                tools: ['Printer calibration utility', 'Test print page']
            },
            {
                title: 'Update Firmware (Software)',
                description: 'Outdated firmware can cause compatibility issues. Check manufacturer website for firmware updates.',
                priority: 'medium',
                estimatedTime: '30 minutes',
                difficulty: 'Medium',
                tools: ['Firmware update utility', 'Stable power supply']
            }
        ]
    },
    'hard drive': {
        issue: 'Hard Drive Failure and Data Corruption',
        recommendations: [
            {
                title: 'Run CHKDSK and S.M.A.R.T. Diagnostics (Software)',
                description: 'Check for file system errors and bad sectors using built-in Windows tools. Run CHKDSK /f and check S.M.A.R.T. status.',
                priority: 'high',
                estimatedTime: '2-4 hours',
                difficulty: 'Low',
                tools: ['Command Prompt', 'CrystalDiskInfo or similar', 'Backup storage']
            },
            {
                title: 'Check Physical Connections (Mechanical)',
                description: 'Loose SATA/power cables can cause intermittent failures. Power down, reseat all drive connections securely.',
                priority: 'high',
                estimatedTime: '15 minutes',
                difficulty: 'Low',
                tools: ['Screwdriver', 'SATA cable (if replacement needed)']
            },
            {
                title: 'Backup Data Immediately (Software)',
                description: 'Before attempting repairs, create a full backup. Use disk imaging software to preserve data.',
                priority: 'high',
                estimatedTime: '1-3 hours',
                difficulty: 'Low',
                tools: ['Backup software', 'External drive', 'Disk imaging tool']
            },
            {
                title: 'Check for Mechanical Failure Signs (Mechanical)',
                description: 'Listen for clicking, grinding, or beeping sounds. These indicate mechanical failure requiring professional recovery.',
                priority: 'high',
                estimatedTime: '30 minutes',
                difficulty: 'Low',
                tools: ['Stethoscope (optional)', 'Quiet environment']
            }
        ]
    },
    'router': {
        issue: 'Network Connectivity and Firmware Issues',
        recommendations: [
            {
                title: 'Power Cycle and Check Physical Connections (Mechanical)',
                description: 'Unplug router for 30 seconds, check all Ethernet cables are securely connected, and verify power adapter is functioning.',
                priority: 'high',
                estimatedTime: '10 minutes',
                difficulty: 'Low',
                tools: ['Ethernet cables', 'Power adapter']
            },
            {
                title: 'Update Router Firmware (Software)',
                description: 'Outdated firmware can cause security vulnerabilities and connectivity issues. Access admin panel and update firmware.',
                priority: 'high',
                estimatedTime: '30 minutes',
                difficulty: 'Medium',
                tools: ['Web browser', 'Router admin access', 'Firmware file']
            },
            {
                title: 'Reset Network Configuration (Software)',
                description: 'Corrupted network settings can prevent connectivity. Reset router to factory defaults and reconfigure network.',
                priority: 'medium',
                estimatedTime: '45 minutes',
                difficulty: 'Medium',
                tools: ['Router admin panel', 'Network configuration details']
            },
            {
                title: 'Check Antenna Connections (Mechanical)',
                description: 'Loose or damaged antennas reduce WiFi range. Ensure antennas are properly screwed in and not damaged.',
                priority: 'low',
                estimatedTime: '5 minutes',
                difficulty: 'Low',
                tools: ['Visual inspection']
            }
        ]
    },
    'monitor': {
        issue: 'Display Issues and Driver Problems',
        recommendations: [
            {
                title: 'Check Cable Connections (Mechanical)',
                description: 'Loose HDMI/DisplayPort/VGA cables cause display issues. Power off, reseat all cables, and check for bent pins.',
                priority: 'high',
                estimatedTime: '10 minutes',
                difficulty: 'Low',
                tools: ['Cable inspection', 'Alternative cable for testing']
            },
            {
                title: 'Update Graphics Drivers (Software)',
                description: 'Outdated or corrupted graphics drivers cause display artifacts and resolution issues. Update drivers from manufacturer.',
                priority: 'high',
                estimatedTime: '20 minutes',
                difficulty: 'Low',
                tools: ['Internet connection', 'NVIDIA/AMD/Intel driver installer']
            },
            {
                title: 'Check Backlight and Power Supply (Mechanical)',
                description: 'Failing backlight or power supply causes dim or black screens. Test with external light source and check power LED.',
                priority: 'medium',
                estimatedTime: '30 minutes',
                difficulty: 'Medium',
                tools: ['Multimeter', 'Flashlight', 'Screwdriver set']
            },
            {
                title: 'Reset Display Settings (Software)',
                description: 'Incorrect resolution or refresh rate settings can cause display problems. Reset to recommended settings in OS.',
                priority: 'low',
                estimatedTime: '5 minutes',
                difficulty: 'Low',
                tools: ['Display Settings panel']
            }
        ]
    },
    'default': {
        issue: 'General Technology Issue',
        recommendations: [
            {
                title: 'Perform Hardware Visual Inspection (Mechanical)',
                description: 'Check for physical damage, loose connections, burnt components, or unusual sounds. Document findings.',
                priority: 'low',
                estimatedTime: '30 minutes',
                difficulty: 'Low',
                tools: ['Flashlight', 'Visual inspection', 'Multimeter']
            },
            {
                title: 'Check System Logs and Error Messages (Software)',
                description: 'Review Windows Event Viewer, system logs, or device-specific error codes to identify software-related issues.',
                priority: 'medium',
                estimatedTime: '30 minutes',
                difficulty: 'Low',
                tools: ['Event Viewer', 'Device Manager', 'System logs']
            },
            {
                title: 'Update All Drivers and Firmware (Software)',
                description: 'Outdated drivers and firmware are common causes of issues. Check manufacturer websites for updates.',
                priority: 'medium',
                estimatedTime: '1 hour',
                difficulty: 'Low',
                tools: ['Internet connection', 'Manufacturer support sites', 'Driver update utilities']
            },
            {
                title: 'Test with Alternative Components (Mechanical)',
                description: 'Isolate hardware issues by testing with known-good components (cables, power supplies, etc.).',
                priority: 'low',
                estimatedTime: '1 hour',
                difficulty: 'Medium',
                tools: ['Alternative components', 'Test equipment']
            }
        ]
    }
};

// Command history
let commandHistory = [];
let historyIndex = -1;

// Store last analyzed device
let lastAnalyzedDevice = null;

// DOM elements
const terminalContent = document.getElementById('terminalContent');
const commandInput = document.getElementById('commandInput');
const panelContent = document.getElementById('panelContent');
const feedbackModal = document.getElementById('feedbackModal');
const feedbackForm = document.getElementById('feedbackForm');
const closeFeedback = document.getElementById('closeFeedback');
const cancelFeedback = document.getElementById('cancelFeedback');
const modelScene = document.getElementById('modelScene');
const rotateBtn = document.getElementById('rotateBtn');
const resetBtn = document.getElementById('resetBtn');
const modelInfo = document.getElementById('modelInfo');
const currentDevice = document.getElementById('currentDevice');
const clearConsole = document.getElementById('clearConsole');

// Tab elements
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const navItems = document.querySelectorAll('.nav-item');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    commandInput.focus();
    
    // Tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-close')) return;
            const tabName = tab.dataset.tab;
            switchTab(tabName);
        });
    });
    
    // Sidebar navigation
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const command = item.dataset.command;
            if (command) {
                handleCommand(command);
                if (command.startsWith('analyze ')) {
                    switchTab('recommendations');
                } else if (command === 'model' || command === '3d' || command === 'view') {
                    switchTab('3d-viewer');
                }
            }
        });
    });
    
    // Command input handler
    commandInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleCommand(commandInput.value.trim());
            commandInput.value = '';
            historyIndex = -1;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                if (historyIndex === -1) {
                    historyIndex = commandHistory.length - 1;
                } else if (historyIndex > 0) {
                    historyIndex--;
                }
                commandInput.value = commandHistory[historyIndex] || '';
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                commandInput.value = commandHistory[historyIndex] || '';
            } else {
                historyIndex = -1;
                commandInput.value = '';
            }
        }
    });
    
    // Clear console
    if (clearConsole) {
        clearConsole.addEventListener('click', () => {
            clearTerminal();
        });
    }
    
    // Feedback modal handlers
    if (closeFeedback) {
        closeFeedback.addEventListener('click', () => {
            feedbackModal.classList.remove('active');
        });
    }
    
    if (cancelFeedback) {
        cancelFeedback.addEventListener('click', () => {
            feedbackModal.classList.remove('active');
            feedbackForm.reset();
        });
    }
    
    // Feedback form handler
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFeedback();
        });
    }
    
    // Close modal when clicking outside
    if (feedbackModal) {
        feedbackModal.addEventListener('click', (e) => {
            if (e.target === feedbackModal) {
                feedbackModal.classList.remove('active');
            }
        });
    }
    
    // Model viewer controls
    if (rotateBtn) {
        rotateBtn.addEventListener('click', () => {
            const model3d = document.querySelector('.model-3d');
            if (model3d) {
                model3d.classList.toggle('rotating');
                rotateBtn.classList.toggle('active');
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const model3d = document.querySelector('.model-3d');
            if (model3d) {
                model3d.classList.remove('rotating');
                model3d.style.transform = 'rotateY(0deg) rotateX(15deg)';
                if (rotateBtn) rotateBtn.classList.remove('active');
            }
        });
    }
});

// Switch tabs
function switchTab(tabName) {
    tabs.forEach(tab => {
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    tabContents.forEach(content => {
        const contentId = content.id;
        let shouldShow = false;
        
        if (tabName === 'console' && contentId === 'consoleTab') {
            shouldShow = true;
        } else if (tabName === 'recommendations' && contentId === 'recommendationsTab') {
            shouldShow = true;
        } else if (tabName === '3d-viewer' && contentId === '3dViewerTab') {
            shouldShow = true;
        }
        
        if (shouldShow) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
}

// Handle commands
function handleCommand(cmd) {
    if (!cmd) return;
    
    commandHistory.push(cmd);
    
    // Display command
    addCommandLine(cmd);
    
    // Process command
    const lowerCmd = cmd.toLowerCase();
    
    if (lowerCmd === 'help' || lowerCmd === 'h') {
        showHelp();
    } else if (lowerCmd === 'clear' || lowerCmd === 'cls') {
        clearTerminal();
    } else if (lowerCmd === 'analyze' || lowerCmd === 'scan') {
        showAnalyzePrompt();
    } else if (lowerCmd.startsWith('analyze ')) {
        const machineType = cmd.substring(7).trim();
        analyzeMachinery(machineType);
    } else if (lowerCmd === 'feedback' || lowerCmd === 'fb') {
        showFeedback();
    } else if (lowerCmd === 'contact' || lowerCmd === 'support') {
        showContact();
    } else if (lowerCmd === 'model' || lowerCmd === '3d' || lowerCmd === 'view') {
        show3DModel();
    } else if (lowerCmd === 'exit' || lowerCmd === 'quit') {
        addOutput('Type "analyze" to start technology analysis or "help" for commands.');
    } else {
        addOutput(`Command not found: ${cmd}. Type 'help' for available commands.`);
    }
}

// Add command line to console
function addCommandLine(cmd) {
    const lineNumber = terminalContent.children.length + 1;
    const commandLine = document.createElement('div');
    commandLine.className = 'console-line';
    commandLine.innerHTML = `
        <span class="line-number">${lineNumber}</span>
        <span class="console-text"><span class="prompt">></span> <span class="command">${escapeHtml(cmd)}</span></span>
    `;
    terminalContent.appendChild(commandLine);
    scrollToBottom();
}

// Add output to console
function addOutput(text, isError = false) {
    const lines = text.split('\n');
    lines.forEach(line => {
        if (line.trim() === '') {
            const emptyLine = document.createElement('div');
            emptyLine.className = 'console-line';
            emptyLine.innerHTML = `
                <span class="line-number">${terminalContent.children.length + 1}</span>
                <span class="console-text"></span>
            `;
            terminalContent.appendChild(emptyLine);
        } else {
            const outputLine = document.createElement('div');
            outputLine.className = 'console-line';
            const lineNumber = terminalContent.children.length + 1;
            const className = isError ? 'error' : 'output';
            outputLine.innerHTML = `
                <span class="line-number">${lineNumber}</span>
                <span class="console-text ${className}">${escapeHtml(line)}</span>
            `;
            terminalContent.appendChild(outputLine);
        }
    });
    scrollToBottom();
}

// Scroll console to bottom
function scrollToBottom() {
    terminalContent.scrollTop = terminalContent.scrollHeight;
}

// Show help
function showHelp() {
    const helpText = `
Available Commands:
  help, h              - Show this help message
  analyze, scan        - Start technology analysis
  analyze [type]       - Analyze specific device type
  model, 3d, view      - View 3D model of last analyzed device
  feedback, fb         - Open feedback form
  contact, support     - Show contact information
  clear, cls           - Clear terminal
  exit, quit           - Exit (demo mode)

Example: analyze computer
Available types: computer, printer, hard drive, router, monitor
    `;
    addOutput(helpText);
}

// Clear console
function clearTerminal() {
    terminalContent.innerHTML = `
        <div class="console-line">
            <span class="line-number">1</span>
            <span class="console-text">Console cleared.</span>
        </div>
    `;
}

// Show analyze prompt
function showAnalyzePrompt() {
    addOutput('Enter device type to analyze (e.g., "analyze computer", "analyze printer", "analyze hard drive", "analyze router", "analyze monitor")');
    addOutput('Available types: computer, printer, hard drive, router, monitor');
}

// Analyze technology device
function analyzeMachinery(machineType) {
    const lowerType = machineType.toLowerCase();
    const scenario = scenarios[lowerType] || scenarios['default'];
    
    // Store the analyzed device for 3D model viewing
    lastAnalyzedDevice = lowerType;
    if (currentDevice) {
        currentDevice.textContent = machineType.charAt(0).toUpperCase() + machineType.slice(1);
    }
    
    addOutput(`\n[DEMO MODE] Analyzing: ${machineType}...`);
    addOutput(`Detected issue: ${scenario.issue}`);
    addOutput('Generating recommendations (software and mechanical fixes)...\n');
    
    // Simulate processing delay
    setTimeout(() => {
        displayRecommendations(scenario.recommendations, scenario.issue);
        addOutput('Analysis complete! Recommendations displayed in panel.');
        addOutput('Type "model" or "3d" to view 3D model of the device.');
        switchTab('recommendations');
    }, 1000);
}

// Display recommendations
function displayRecommendations(recommendations, issue) {
    panelContent.innerHTML = `
        <div class="message success">
            <strong>Issue Detected:</strong> ${issue}
        </div>
    `;
    
    recommendations.forEach((rec, index) => {
        const recDiv = document.createElement('div');
        recDiv.className = `recommendation-item priority-${rec.priority}`;
        recDiv.innerHTML = `
            <div class="recommendation-title">${index + 1}. ${rec.title}</div>
            <div class="recommendation-description">${rec.description}</div>
            <div class="recommendation-details">
                <strong>Priority:</strong> ${rec.priority.toUpperCase()} | 
                <strong>Time:</strong> ${rec.estimatedTime} | 
                <strong>Difficulty:</strong> ${rec.difficulty}<br>
                <strong>Tools Required:</strong> ${rec.tools.join(', ')}
            </div>
        `;
        panelContent.appendChild(recDiv);
    });
}

// Show feedback
function showFeedback() {
    if (feedbackModal) {
        feedbackModal.classList.add('active');
        addOutput('Feedback form opened.');
    }
}

// Handle feedback submission
function handleFeedback() {
    const rating = document.getElementById('feedbackRating').value;
    const comment = document.getElementById('feedbackComment').value;
    
    if (!rating) {
        alert('Please select a rating.');
        return;
    }
    
    // Demo mode - just show success message
    addOutput(`\n[DEMO MODE] Feedback submitted successfully!`);
    addOutput(`Rating: ${rating}`);
    if (comment) {
        addOutput(`Comment: ${comment}`);
    }
    addOutput('Thank you for your feedback! (This is a demo - feedback was not actually saved.)\n');
    
    // Reset form and close modal
    if (feedbackForm) feedbackForm.reset();
    if (feedbackModal) feedbackModal.classList.remove('active');
    switchTab('console');
}

// Show contact
function showContact() {
    const contactText = `
Contact Information:
  Phone: +1 (555) 123-4567
  Email: support@glitchguard.demo
  
  Available 24/7 for support inquiries.
  (Demo mode - contact information is not functional)
    `;
    addOutput(contactText);
}

// Show 3D Model
function show3DModel() {
    if (!lastAnalyzedDevice) {
        addOutput('No device analyzed yet. Please analyze a device first using "analyze [type]".');
        return;
    }
    
    addOutput(`\n[DEMO MODE] Generating 3D model for: ${lastAnalyzedDevice}...`);
    addOutput('Rendering wireframe visualization...\n');
    
    // Clear previous model
    if (modelScene) modelScene.innerHTML = '';
    
    // Generate model based on device type
    setTimeout(() => {
        generate3DModel(lastAnalyzedDevice);
        switchTab('3d-viewer');
        addOutput('3D model viewer opened. Use controls to rotate and reset view.');
    }, 500);
}

// Generate 3D model based on device type
function generate3DModel(deviceType) {
    const model3d = document.createElement('div');
    model3d.className = 'model-3d';
    model3d.style.transform = 'rotateY(0deg) rotateX(15deg)';
    
    let modelHTML = '';
    let deviceName = '';
    
    switch(deviceType) {
        case 'computer':
            deviceName = 'Computer';
            modelHTML = `
                <div class="computer-model">
                    <div class="computer-screen"></div>
                    <div class="computer-base"></div>
                </div>
            `;
            break;
        case 'printer':
            deviceName = 'Printer';
            modelHTML = `
                <div class="printer-model">
                    <div class="printer-body"></div>
                    <div class="printer-tray"></div>
                    <div class="printer-panel"></div>
                </div>
            `;
            break;
        case 'hard drive':
            deviceName = 'Hard Drive';
            modelHTML = `
                <div class="hard-drive-model">
                    <div class="hdd-body"></div>
                    <div class="hdd-label"></div>
                    <div class="hdd-connector"></div>
                </div>
            `;
            break;
        case 'router':
            deviceName = 'Router';
            modelHTML = `
                <div class="router-model">
                    <div class="router-body"></div>
                    <div class="router-antenna router-antenna-1"></div>
                    <div class="router-antenna router-antenna-2"></div>
                    <div class="router-leds">
                        <div class="led"></div>
                        <div class="led"></div>
                        <div class="led"></div>
                        <div class="led"></div>
                    </div>
                </div>
            `;
            break;
        case 'monitor':
            deviceName = 'Monitor';
            modelHTML = `
                <div class="monitor-model">
                    <div class="monitor-screen"></div>
                    <div class="monitor-stand"></div>
                    <div class="monitor-base"></div>
                </div>
            `;
            break;
        default:
            deviceName = 'Generic Device';
            modelHTML = `
                <div class="wireframe-box" style="width: 150px; height: 100px; transform: translateZ(10px);"></div>
            `;
    }
    
    model3d.innerHTML = modelHTML;
    modelScene.appendChild(model3d);
    
    // Update model info
    if (modelInfo) {
        modelInfo.textContent = `Device: ${deviceName} | 3D Visualization`;
    }
    
    // Auto-start rotation
    setTimeout(() => {
        model3d.classList.add('rotating');
        rotateBtn.classList.add('active');
    }, 300);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

