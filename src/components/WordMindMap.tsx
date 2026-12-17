import React, { useEffect, useState, useRef } from 'react';

interface Node {
    id: string;
    label: string;
    type: 'core' | 'user' | 'ai';
    level: number; // 0, 1, 2, 3...
    connections: string[];
}

// Physics Node Interface (replaces AnimationData)
// Physics Node Interface (replaces AnimationData)
interface PhysicsNode {
    id: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    mass: number;
    radius: number; // For collision
    isFixed: boolean; // For dragged node
    // Ambient motion params
    phase: number;
    wanderSpeed: number;

    // NEW: Sector Locking Params
    homeX: number;
    homeY: number;
    level: number; // Needed for physics tuning
    baseAngle?: number; // Radial angle for sector constraint
    rank?: number; // Order index for semantic distance (0 = most important = closest)
}

interface WordMindMapProps {
    content: string;
}

const WordMindMap: React.FC<WordMindMapProps> = ({ content }) => {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

    // Refs
    const nodeRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const lineRefs = useRef<{ [key: string]: SVGLineElement | null }>({});
    const animationFrameId = useRef<number | null>(null);

    // Physics State
    const simulationNodesRef = useRef<{ [key: string]: PhysicsNode }>({});
    const nodesRef = useRef<Node[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    // Interaction Helper

    // --- Dictionary (Same as before) ---
    const getExpansionWords = (word: string): string[] => {
        const dictionary: Record<string, string[]> = {
            '직업': ['개발자', '디자이너', '기획자', '프리랜서', '창업가'],
            '전공': ['컴퓨터공학', '예술', '경영', '심리학', '철학'],
            '취미': ['운동', '독서', '여행', '요리', '음악', '미술', '영화', '게임'],
            '적성': ['창의성', '분석', '소통', '리더십', '손재주'],
            '활동': ['봉사', '동아리', '프로젝트', '여행', '스터디'],
            '운동': ['헬스', '요가', '러닝', '등산', '수영'],
            '독서': ['인문학', '소설', '경제', '자기계발'],
            '여행': ['유럽', '휴양지', '배낭여행', '캠핑'],
            '요리': ['베이킹', '한식', '파스타', '커피'],
            '음악': ['재즈', '클래식', '케이팝', '밴드'],
            '기록': ['일기', '블로그', '사진', '메모', '역사'],
            '성장': ['공부', '자격증', '독서', '운동', '습관'],
            '꿈': ['직업', '목표', '내집마련', '세계일주', '행복'],
            '경험': ['여행', '아르바이트', '인턴', '실패', '성공'],
            '노력': ['공부', '연습', '야근', '새벽', '땀'],
            '세상': ['사회', '뉴스', '트렌드', '경제'],
            '변화': ['이사', '이직', '결혼', '졸업'],
            '기획': ['ppt', '아이디어', '발표', '회의'],
        };
        const fallbacks = ['커피', '산책', '영화', '음악', '친구', '대화', '주말', '휴식'];
        for (const key in dictionary) {
            if (word.includes(key) || key.includes(word)) return dictionary[key];
        }
        const shuffled = [...fallbacks].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 2);
    };

    // --- Initialization & Progressive ---
    // --- Initialization & Progressive ---
    useEffect(() => {
        const words = content.split(/[\s,.]+/).filter(w => w.length >= 2).slice(0, 4);
        const uniqueWords = Array.from(new Set(words));
        const centerNodeId = 'core';

        const initialNodes: Node[] = [];
        const simNodes: { [key: string]: PhysicsNode } = {};

        // 1. Core - COMPACT SIZE
        initialNodes.push({ id: centerNodeId, label: '나의 생각', type: 'core', level: 0, connections: [] });
        simNodes[centerNodeId] = {
            id: centerNodeId, x: 50, y: 50, vx: 0, vy: 0, mass: 60, radius: 12, isFixed: false,
            phase: 0, wanderSpeed: 0.0001,
            homeX: 50, homeY: 50, level: 0
        };

        // 2. User Nodes - ANCHORED SECTORS (Seed Level 1)
        uniqueWords.forEach((word, index) => {
            const angle = (index / uniqueWords.length) * 2 * Math.PI;
            const nodeId = `user-${index}`;
            const startX = 50 + Math.cos(angle) * 12; // Start closer
            const startY = 50 + Math.sin(angle) * 12;

            initialNodes.push({ id: nodeId, label: word, type: 'user', level: 1, connections: [centerNodeId] });
            simNodes[nodeId] = {
                id: nodeId, x: startX, y: startY, vx: 0, vy: 0, mass: 20, radius: 6, isFixed: false,
                phase: Math.random() * 10, wanderSpeed: 0.0003 + Math.random() * 0.0003,
                homeX: startX, homeY: startY, level: 1, baseAngle: angle, rank: index // Rank: 0 = Closest
            };
        });

        nodesRef.current = initialNodes;
        simulationNodesRef.current = simNodes;
        // setNodes(initialNodes); // Move state update out of immediate effect body if possible, or wrap in timeout
        setTimeout(() => setNodes(initialNodes), 0);

        // 3. Progressive Queueing System
        const expansionQueue: Array<{
            type: 'ai',
            level: number,
            parentId: string,
            label: string,
            angleOffset: number
        }> = [];

        // Queue Level 2 nodes for each User node
        uniqueWords.forEach((word, index) => {
            const userNodeId = `user-${index}`;

            const expansions = getExpansionWords(word);
            expansions.forEach((expWord, k) => {
                expansionQueue.push({
                    type: 'ai',
                    level: 2,
                    parentId: userNodeId,
                    label: expWord,
                    angleOffset: (k === 0 ? -0.4 : 0.4) // Spread L2 slightly
                });
            });
        });

        // 4. Expansion Interval (Tick every 600ms)
        const interval = setInterval(() => {
            if (expansionQueue.length === 0) return;

            // Pop one pending node
            const nextItem = expansionQueue.shift();
            if (!nextItem) return;

            const parentNode = simulationNodesRef.current[nextItem.parentId];
            if (!parentNode) return;

            // Create Node Data
            const newNodeId = `ai-${nextItem.level}-${nextItem.parentId}-${Date.now()}`; // Unique ID

            // Calculate spawn position relative to parent
            // L2 nodes spawn near user node based on parent's angle + offset
            let spawnAngle = 0;
            if (nextItem.level === 2 && parentNode.baseAngle !== undefined) {
                spawnAngle = parentNode.baseAngle + nextItem.angleOffset;
            } else {
                // For L3, spawn randomly or outward from parent
                spawnAngle = Math.random() * Math.PI * 2;
            }

            const dist = 10; // Start close to parent to "pop" out
            const startX = parentNode.x + Math.cos(spawnAngle) * dist;
            const startY = parentNode.y + Math.sin(spawnAngle) * dist;

            const newNode: Node = {
                id: newNodeId,
                label: nextItem.label,
                type: 'ai',
                level: nextItem.level,
                connections: [nextItem.parentId]
            };

            const newSimNode: PhysicsNode = {
                id: newNodeId,
                x: startX, y: startY,
                vx: (startX - parentNode.x) * 0.05, // Initial velocity outward
                vy: (startY - parentNode.y) * 0.05,
                mass: nextItem.level === 2 ? 4 : 2,
                radius: nextItem.level === 2 ? 5 : 4,
                isFixed: false,
                phase: Math.random() * 10,
                wanderSpeed: 0.0005 + Math.random() * 0.0005,
                homeX: startX, homeY: startY,
                level: nextItem.level
            };

            // Add to State & Refs
            simulationNodesRef.current[newNodeId] = newSimNode;
            setNodes(prev => {
                const updated = [...prev, newNode];
                nodesRef.current = updated;
                return updated;
            });

            // If L2 node spawned, queue its L3 child (Chain Reaction)
            if (nextItem.level === 2) {
                const deepWords = getExpansionWords(nextItem.label);
                // Queue just 1 deep word to avoid overcrowding
                if (deepWords.length > 0) {
                    expansionQueue.push({
                        type: 'ai',
                        level: 3,
                        parentId: newNodeId,
                        label: deepWords[0],
                        angleOffset: 0 // angle doesn't matter much for L3
                    });
                }
            }

        }, 600); // 600ms per node for pleasant pacing

        return () => clearInterval(interval);
    }, [content]);


    // --- Physics Simulation Loop ---
    useEffect(() => {
        // **BREATHING GALAXY MODE**
        const kSpringBase = 0.005; // Base Spring (stronger to hold back escapees)
        const restLengthBase = 18;

        // **NEW: Breathing Gravity**
        const breatheSpeed = 0.0008;

        // **Repulsion: SOFT SPHERE**
        const repulsionRadius = 25;
        const maxRepulsionForce = 0.08;

        const friction = 0.92; // Slightly more drag for stability

        const animate = (time: number) => {
            const simNodes = simulationNodesRef.current;
            const nodeIds = Object.keys(simNodes);
            const currentNodes = nodesRef.current;

            const breath = Math.sin(time * breatheSpeed);
            // Removed unused gravity variables


            // 1. Apply Forces
            nodeIds.forEach(id => {
                const node = simNodes[id];
                if (node.isFixed) return;

                let fx = 0;
                let fy = 0;

                // A. Ambient Wandering Force (The "Orbit")
                const dxC = node.x - 50;
                const dyC = node.y - 50;
                const distC = Math.sqrt(dxC * dxC + dyC * dyC);

                // Tangential force (Rotation)
                if (distC > 1 && id !== 'core') {
                    const spinForce = 0.002;
                    fx += -dyC * spinForce / distC;
                    fy += dxC * spinForce / distC;
                }

                // Standard Wander
                const wanderX = Math.sin(time * 0.0005 * node.wanderSpeed + node.phase) * 0.015;
                const wanderY = Math.cos(time * 0.0006 * node.wanderSpeed + node.phase + 2) * 0.015;
                fx += wanderX;
                fy += wanderY;

                // B. **physics Logic per Level**
                if (node.level === 0) {
                    // Core: Heavy tether
                    fx += (50 - node.x) * 0.02;
                    fy += (50 - node.y) * 0.02;
                } else if (node.level === 1) {
                    // User Nodes: SECTOR LOCK (Strong Angular Tether)
                    if (node.baseAngle !== undefined) {
                        const currentAngle = Math.atan2(dyC, dxC);
                        let dAngle = node.baseAngle - currentAngle;
                        while (dAngle > Math.PI) dAngle -= 2 * Math.PI;
                        while (dAngle < -Math.PI) dAngle += 2 * Math.PI;

                        const tangentX = -dyC;
                        const tangentY = dxC;
                        const tangentLen = Math.sqrt(tangentX * tangentX + tangentY * tangentY);

                        const lockStrength = 0.005 * (distC > 1 ? distC : 1);
                        fx += (tangentX / tangentLen) * dAngle * lockStrength;
                        fy += (tangentY / tangentLen) * dAngle * lockStrength;

                        // Radial Breathing (Mild)
                        // Semantic Distance: Lower rank (Index 0) orbits closer (12px), Higher rank orbits further (16px, 20px...)
                        const semanticBaseDist = 12 + (node.rank || 0) * 4;
                        const idealRadius = semanticBaseDist + (breath * 5);
                        const dRadius = idealRadius - distC;
                        const radialStrength = 0.002;
                        fx += (dxC / distC) * dRadius * radialStrength;
                        fy += (dyC / distC) * dRadius * radialStrength;

                        // NEW: Gentle Gathering Force (Slowly pull towards center)
                        const gatherStrength = 0.0003;
                        fx += (50 - node.x) * gatherStrength;
                        fy += (50 - node.y) * gatherStrength;
                    }
                } else {
                    // **NEW: ESCAPE INSTINCT (Antigravity)**
                    // Level 2+: Push AWAY from center strongly
                    // But TETHER pulls them back.
                    // Instead of Gravity pulling IN, we apply Antigravity pushing OUT.
                    // This creates the "trying to move away but pulled back" effect.

                    const escapeForce = 0.0025; // Gentle constant push
                    if (distC > 0.1) {
                        fx += (dxC / distC) * escapeForce;
                        fy += (dyC / distC) * escapeForce;
                    }

                    // Still apply weak sector gravity? No, let the tether do the work.
                }

                // C. Repulsion (SOFT LINEAR SPHERE)
                nodeIds.forEach(otherId => {
                    if (id === otherId) return;
                    const other = simNodes[otherId];
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    let distSq = dx * dx + dy * dy;

                    if (distSq < 0.01) distSq = 0.01;

                    if (distSq < (repulsionRadius * repulsionRadius)) {
                        const dist = Math.sqrt(distSq);
                        const forceMagnitude = maxRepulsionForce * (1 - (dist / repulsionRadius));

                        fx += (dx / dist) * forceMagnitude;
                        fy += (dy / dist) * forceMagnitude;
                    }
                });

                // D. Connected Spring Forces
                const myConnections = currentNodes.find(n => n.id === id)?.connections || [];
                myConnections.forEach(targetId => {
                    const target = simNodes[targetId];
                    if (!target) return;

                    // Don't pull parent too hard if level 1 (parent is anchor)
                    if (node.level === 1 && target.level === 0) {
                        return;
                    }

                    const dx = target.x - node.x;
                    const dy = target.y - node.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // **TENSION TUNING**
                    let k = kSpringBase;
                    let length = restLengthBase;

                    if (node.level > 1) {
                        // Child nodes: Stronger spring to fight the escape force
                        k *= 1.5;
                        length *= 1.2; // Longer leash for outer nodes
                    }

                    const force = (dist - length) * k;

                    fx += (dx / dist) * force;
                    fy += (dy / dist) * force;

                    if (!target.isFixed) {
                        target.vx -= (dx / dist) * force / target.mass;
                        target.vy -= (dy / dist) * force / target.mass;
                    }
                });

                node.vx += fx / node.mass;
                node.vy += fy / node.mass;
            });

            // 2. Integration
            nodeIds.forEach(id => {
                const node = simNodes[id];
                if (node.isFixed) {
                    node.vx = 0; node.vy = 0; return;
                }

                node.vx *= friction;
                node.vy *= friction;

                const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
                const maxSpeed = 0.35; // Increased max speed slightly for flow
                if (speed > maxSpeed) {
                    node.vx = (node.vx / speed) * maxSpeed;
                    node.vy = (node.vy / speed) * maxSpeed;
                }

                node.x += node.vx;
                node.y += node.vy;

                // NO BOUNDARIES. Absolutely.
            });

            // 3. Render
            nodeIds.forEach(id => {
                const node = simNodes[id];
                const nodeEl = nodeRefs.current[id];
                if (nodeEl) {
                    nodeEl.style.left = `${node.x}%`;
                    nodeEl.style.top = `${node.y}%`;
                }
            });

            Object.keys(lineRefs.current).forEach(lineKey => {
                const [sourceId, targetId] = lineKey.split('__');
                const lineEl = lineRefs.current[lineKey];
                const source = simNodes[sourceId];
                const target = simNodes[targetId];

                if (lineEl && source && target) {
                    lineEl.setAttribute('x1', `${source.x}%`);
                    lineEl.setAttribute('y1', `${source.y}%`);
                    lineEl.setAttribute('x2', `${target.x}%`);
                    lineEl.setAttribute('y2', `${target.y}%`);
                }
            });

            animationFrameId.current = requestAnimationFrame(animate);
        };

        animationFrameId.current = requestAnimationFrame(animate);
        return () => {
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        };
    }, [nodes]);


    // --- Interaction ---
    const handleMouseDown = (e: React.MouseEvent, nodeId: string) => {
        e.stopPropagation();
        if (!containerRef.current) return;

        setDraggedNodeId(nodeId);
        setSelectedNodeId(nodeId);

        if (simulationNodesRef.current[nodeId]) {
            simulationNodesRef.current[nodeId].isFixed = true;
            simulationNodesRef.current[nodeId].vx = 0;
            simulationNodesRef.current[nodeId].vy = 0;
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!draggedNodeId || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        if (simulationNodesRef.current[draggedNodeId]) {
            simulationNodesRef.current[draggedNodeId].x = x;
            simulationNodesRef.current[draggedNodeId].y = y;
        }
    };

    const handleMouseUp = () => {
        if (draggedNodeId && simulationNodesRef.current[draggedNodeId]) {
            const node = simulationNodesRef.current[draggedNodeId];
            node.isFixed = false;
        }
        setDraggedNodeId(null);
    };

    // Check connection for highlight
    const isRelated = (id1: string, id2: string | null) => {
        if (!id2) return false;
        if (id1 === id2) return true;
        const node1 = nodes.find(n => n.id === id1);
        const node2 = nodes.find(n => n.id === id2);
        if (!node1 || !node2) return false;
        return node1.connections.includes(id2) || node2.connections.includes(id1);
    }

    return (
        <div
            ref={containerRef}
            className={`mindmap-container mindmap-container-canvas animate-in ${draggedNodeId ? 'grabbing' : ''}`}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={() => setSelectedNodeId(null)}
        >
            <svg className="mindmap-svg-layer">
                {nodes.map(node =>
                    node.connections.map(targetId => {
                        const lineKey = `${node.id}__${targetId}`;
                        const target = nodes.find(n => n.id === targetId);
                        if (!target) return null;

                        const isHighlighted = selectedNodeId
                            ? (isRelated(node.id, selectedNodeId) && isRelated(targetId, selectedNodeId))
                            : true;

                        return (
                            <line
                                key={lineKey}
                                ref={el => { lineRefs.current[lineKey] = el; }}
                                className={`mindmap-line ${selectedNodeId ? (isHighlighted ? 'mindmap-line-highlighted' : 'mindmap-line-dimmed') : ''}`}
                                stroke={node.type === 'ai' || target.type === 'ai' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(167, 139, 250, 0.5)'}
                                strokeWidth={selectedNodeId && isHighlighted ? "3" : (node.type === 'ai' || target.type === 'ai' ? "1" : "2")}
                            />
                        );
                    })
                )}
            </svg>

            {nodes.map(node => {
                const isSelected = selectedNodeId === node.id;
                const isConnected = selectedNodeId ? isRelated(node.id, selectedNodeId) : false;
                const isDimmed = selectedNodeId && !isSelected && !isConnected;

                return (
                    <div
                        key={node.id}
                        ref={el => { nodeRefs.current[node.id] = el; }}
                        onMouseDown={(e) => handleMouseDown(e, node.id)}
                        className={`mindmap-node mindmap-node-physics ${node.type} ${node.level === 3 ? 'level-3' : ''} ${isSelected ? 'selected' : ''} ${isConnected ? 'connected' : ''} ${isDimmed ? 'dimmed' : ''} ${draggedNodeId === node.id ? 'dragged' : ''}`}
                    >
                        {node.type === 'user' && <span>✨</span>}
                        {node.label}
                    </div>
                )
            })}
            <div className="mindmap-footer-hint">
                *생각을 확장하고 세계관을 넓혀 보세요.
            </div>
        </div>
    );
};

export default WordMindMap;
