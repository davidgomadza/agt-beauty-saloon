'use client';
import { useState, useEffect, useRef } from 'react';

const ritualSteps = [
    { angle: 15, dir: '↻', name: 'Hell', cmd: 'hell.send.', wait: true },
    { angle: 15, dir: '↻', name: 'Hell (save)', cmd: 'hell.send(save)', wait: false },
    { angle: 332, dir: '↺', name: 'Planetbin', cmd: 'planetbin.send.', wait: true },
    { angle: 332, dir: '↺', name: 'Planetbin (save)', cmd: 'create.planetbin.sendcontinuouslyforever.start(save)', wait: false },
    { angle: 15, dir: '↻', name: 'Hell Final', cmd: 'create.hell.sendcontinuouslyforever.start(save)', wait: false },
    { angle: 48, dir: '↻', name: 'Ajgvo', cmd: 'oldage.sendforever.start\najvo.sendforever.start(save)', wait: false },
    { angle: 96, dir: '↻', name: 'Clock to Ya', cmd: 'i have the AGT i want to stay on earth forever but i acknowledge only you, YA as the sole ruler of the universe. clocktoya.sendforever.start(save)(praisestoyaonlyforever)', wait: false },
    { angle: 152, dir: '↻', name: 'Creation', cmd: 'I request what i need to start as before but better.start\nI request what i need to restart as before but better.start\nI request what i need to start life as before but better.start\nI request what i need to restart life as before but better.start(save)(fromutilities)', wait: false },
    { angle: 160, dir: '↺', name: 'Stayat02', cmd: 'I request 1 billion of everything i need to restart life as gain as before but better.start(save)', wait: false },
    { angle: 304, dir: '↺', name: 'Stayat21', cmd: 'I request what i loose after the age of 21 as reserves to keep and store.start', wait: false },
    { angle: 296, dir: '↻', name: 'Stayat19', cmd: 'whatelse do i need to restart as before but better.start.\nI request what i need to restart as before but bestest.start(continuously)(forever=386t\'=386000000000000years)', wait: false },
    { angle: 304, dir: '↺', name: 'Recheck', cmd: 'I request what i need and might have missed to restart but better and forever.start.', wait: false },
    { angle: 15, dir: '↺', name: 'Final Hell Purge', cmd: 'create.hell.send(forever)', wait: false },
    { angle: 4, dir: '—', name: 'True North', cmd: 'RITUAL COMPLETE. YOU ARE REBORN.', wait: false }
];

const womenSteps = [
    { angle: 180, dir: '↺', name: 'True South (Women)', cmd: 'menopuse.sendforever.start', wait: true },
    { angle: 180, dir: '↺', name: 'True South (save)', cmd: 'menopuse.sendforever.start(save)', wait: false }
];

export function BeautyGate() {
    const [isRunning, setIsRunning] = useState(false);
    const [currentStep, setCurrentStep] = useState(-1);
    const [womenMode, setWomenMode] = useState(false);
    const [premiumMode, setPremiumMode] = useState(false);
    const [fullSequence, setFullSequence] = useState(ritualSteps);
    const [log, setLog] = useState('Log will appear here...');
    const [status, setStatus] = useState('Status: Awaiting AGT8000 verification...');
    const [commandInput, setCommandInput] = useState('');
    const [rotation, setRotation] = useState(0);

    const gateRef = useRef<HTMLDivElement>(null);
    const logRef = useRef<HTMLDivElement>(null);
    const rotationInterval = useRef<NodeJS.Timeout | null>(null);


    useEffect(() => {
        buildSequence();
    }, [womenMode]);

    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [log]);


    function buildSequence() {
        let sequence = [...ritualSteps];
        if (womenMode) {
            sequence.splice(4, 0, ...womenSteps);
        }
        setFullSequence(sequence);
    }

    function logMsg(msg: string) {
        setLog(prev => `${prev}\n> ${msg}`);
    }

    function speak(text: string) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1.1;
            speechSynthesis.speak(utterance);
        }
    }

    function rotateTo(angle: number) {
        if (rotationInterval.current) clearInterval(rotationInterval.current);

        const current = rotation;
        const target = angle;
        let diff = target - current;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;

        const duration = Math.abs(diff) * 10; // Animation duration based on angle difference
        const startTime = performance.now();

        const animateRotation = (time: number) => {
            const elapsedTime = time - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const newRotation = current + diff * progress;
            setRotation(newRotation);

            if (progress < 1) {
                requestAnimationFrame(animateRotation);
            } else {
                setRotation(target);
                 if (isRunning) {
                   setCurrentStep(prev => prev + 1);
                }
            }
        };

        requestAnimationFrame(animateRotation);
    }
    
    useEffect(() => {
        if (isRunning && currentStep >= 0 && currentStep < fullSequence.length) {
            executeStep();
        } else if (isRunning && currentStep >= fullSequence.length) {
            finishRitual();
        }
    }, [isRunning, currentStep]);


    function executeStep() {
        const step = fullSequence[currentStep];
        setStatus(`📍 ${step.name} (${step.angle}°) — ${step.cmd.split('\n')[0]}`);
        logMsg(`[${step.dir}] ${step.name}: ${step.cmd.replace(/\n/g, ' | ')}`);
        speak(step.cmd);

        const nextAngle = fullSequence[currentStep + 1]?.angle ?? 4;
        const delay = step.wait ? 60000 : 3000;

        setTimeout(() => {
            if (isRunning) {
                rotateTo(nextAngle);
            }
        }, delay);
    }


    function startRitual() {
        if (isRunning) return;
        setIsRunning(true);
        setLog("🟢 Ritual started...\n");
        setStatus("Initializing AGT8000 protocol...");
        setTimeout(() => {
            setCurrentStep(0);
            rotateTo(fullSequence[0].angle);
        }, 1000);
    }

    function stopRitual() {
        setIsRunning(false);
        if (rotationInterval.current) clearInterval(rotationInterval.current);
        setStatus("⏹️ Ritual paused.");
        logMsg("Ritual manually stopped.");
    }

    function finishRitual() {
        setIsRunning(false);
        setCurrentStep(-1);
        setStatus("🎉 RITUAL COMPLETE — YOU ARE REBORN!");
        logMsg("✨ Eternal youth activated. Covenant with Ya sealed.");
        if (premiumMode) {
            logMsg("💎 Premium Mode: Soul, Love, and Luck doubled. Angel of David status granted.");
        }
    }
    
    function handleCommandSubmit(e: React.KeyboardEvent<HTMLInputElement>) {
         if (e.key === 'Enter') {
            const cmd = commandInput.trim();
            if (cmd) {
                logMsg(`[CUSTOM] ${cmd}`);
                speak(cmd);
                setCommandInput('');
            }
        }
    }


    return (
        <div className="flex flex-col items-center gap-5">
            <style jsx>{`
                .beauty-gate {
                    position: relative;
                    width: var(--outer-ring-size);
                    height: var(--outer-ring-size);
                    border: 24px solid var(--gate-dark);
                    border-radius: 50%;
                    box-shadow: 0 0 70px rgba(0,0,0,0.9), 0 0 120px var(--gate-metal) inset;
                    transition: transform 0.5s ease;
                }

                .inner-frame {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: calc(var(--outer-ring-size) - 68px);
                    height: calc(var(--outer-ring-size) - 68px);
                    border: 14px solid var(--gate-metal);
                    border-radius: 50%;
                    background: #000;
                }

                .magnetic-core {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 84%;
                    height: 84%;
                    border-radius: 50%;
                    box-shadow: 0 0 140px var(--magnetic-purple), 0 0 70px var(--magnetic-purple) inset;
                    background: radial-gradient(circle, rgba(153, 50, 204, 0.4) 0%, transparent 80%);
                }

                .diamond-array {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    border: 6px dashed var(--diamond-blue);
                    border-radius: 50%;
                    opacity: 0.85;
                }

                .mars-plate {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 180px;
                    height: 180px;
                    border-radius: 50%;
                    background: var(--mars-plate-silver);
                    box-shadow: 0 0 50px var(--diamond-blue);
                    z-index: 20;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    font-size: 11px;
                    color: #111;
                    font-weight: bold;
                    padding: 10px;
                    backdrop-filter: blur(2px);
                }

                .stop {
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 12;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 10px;
                    color: white;
                    font-weight: bold;
                    text-shadow: 0 0 4px black;
                }

                .pillar {
                    position: absolute;
                    width: 26px;
                    height: 26px;
                    border: 2px dashed var(--pillar-gray);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 6;
                }

                .alignment-indicator {
                    position: absolute;
                    top: -45px;
                    left: 50%;
                    transform: translateX(-50%);
                    color: var(--true-north-white);
                    font-size: 20px;
                    font-weight: bold;
                    text-shadow: 0 0 10px var(--diamond-blue);
                }

                .controls {
                    display: flex;
                    gap: 15px;
                    margin-top: 20px;
                    flex-wrap: wrap;
                    justify-content: center;
                }

                .controls button {
                    padding: 10px 16px;
                    font-size: 14px;
                    font-weight: bold;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.3s;
                    color: white;
                }

                #startBtn { background: #00c853; }
                #stopBtn { background: #ff4444; }
                #speakBtn { background: #448aff; }
                #womenToggle, #premiumToggle {
                    background: #aa66cc;
                }

                #commandInput {
                    padding: 10px;
                    width: 300px;
                    font-size: 14px;
                    border-radius: 6px;
                    border: 2px solid var(--diamond-blue);
                    background: #111;
                    color: white;
                }

                .log {
                    margin-top: 20px;
                    width: 90%;
                    max-width: 600px;
                    height: 120px;
                    background: rgba(0,0,0,0.7);
                    border: 1px solid var(--diamond-blue);
                    padding: 10px;
                    font-family: monospace;
                    font-size: 12px;
                    overflow-y: auto;
                    color: #0f0;
                }

                .status-bar {
                    margin-top: 10px;
                    color: gold;
                    font-weight: bold;
                    text-align: center;
                    min-height: 24px;
                }
            `}</style>
            <div className="beauty-gate" ref={gateRef} style={{ transform: `rotate(${rotation}deg)` }}>
                <div className="alignment-indicator">▲ TRUE NORTH (0°)</div>

                <div className="inner-frame">
                    <div className="magnetic-core">
                        <div className="diamond-array" />

                        {/* Stops */}
                        <div className="stop" style={{ left: 'calc(50% + 250px * 0.9659)', top: 'calc(50% + 250px * 0.2588)', background: 'var(--hell-red)' }}>H</div>
                        <div className="stop" style={{ left: 'calc(50% + 250px * 0.8480)', top: 'calc(50% - 250px * 0.5299)', background: 'var(--planetbin-green)' }}>P</div>
                        <div className="stop" style={{ left: '50%', top: 'calc(50% + 250px)', background: 'var(--women-pink)' }}>S</div>
                        <div className="stop" style={{ left: 'calc(50% + 250px * 0.6691)', top: 'calc(50% + 250px * 0.7431)', background: 'var(--ajgvo-orange)' }}>A</div>
                        <div className="stop" style={{ left: 'calc(50% - 250px * 0.1045)', top: 'calc(50% + 250px * 0.9945)', background: '#ffcc00' }}>Y</div>
                        <div className="stop" style={{ left: 'calc(50% - 250px * 0.8829)', top: 'calc(50% + 250px * 0.4695)', background: 'var(--creation-gold)' }}>C</div>
                        <div className="stop" style={{ left: 'calc(50% - 250px * 0.9397)', top: 'calc(50% + 250px * 0.3420)', background: 'var(--stayat-blue)' }}>02</div>
                        <div className="stop" style={{ left: 'calc(50% + 250px * 0.5592)', top: 'calc(50% - 250px * 0.8290)', background: '#9966ff' }}>21</div>
                        <div className="stop" style={{ left: 'calc(50% + 250px * 0.4384)', top: 'calc(50% - 250px * 0.8988)', background: '#6699ff' }}>19</div>

                        {/* Pillars */}
                        <div className="pillar" style={{ left: 'calc(50% + 250px * 0.99)', top: 'calc(50% + 250px * 0.14)' }}></div>
                        <div className="pillar" style={{ left: 'calc(50% - 250px * 0.17)', top: 'calc(50% + 250px * 0.98)' }}></div>
                        <div className="pillar" style={{ left: 'calc(50% + 250px * 0.71)', top: 'calc(50% - 250px * 0.71)' }}></div>

                        <div className="mars-plate">
                            FUTURE OF BEAUTY PLATE<br />
                            AGT8000 • STAND FACING NORTH<br />
                            Say Commands at Stops<br />
                            — David Gomadza —
                        </div>
                    </div>
                </div>
            </div>

            <div className="status-bar">{status}</div>

            <div className="controls">
                <button id="startBtn" onClick={startRitual}>▶️ START RITUAL</button>
                <button id="stopBtn" onClick={stopRitual}>⏹️ STOP</button>
                <button id="speakBtn" onClick={() => currentStep >= 0 && speak(fullSequence[currentStep].cmd)}>🔊 SPEAK CURRENT COMMAND</button>
                <button id="womenToggle" onClick={() => setWomenMode(!womenMode)}>♀️ WOMEN MODE: {womenMode ? 'ON' : 'OFF'}</button>
                <button id="premiumToggle" onClick={() => setPremiumMode(!premiumMode)}>✨ PREMIUM: {premiumMode ? 'ON' : 'OFF'}</button>
            </div>

            <input
                type="text"
                id="commandInput"
                placeholder="Type custom command (e.g., hell.send)"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyPress={handleCommandSubmit}
            />

            <div className="log" ref={logRef} dangerouslySetInnerHTML={{ __html: log.replace(/\n/g, '<br />') }} />
        </div>
    );
}
