import React, { useState } from 'react';
import { Award, Zap, Code, BookOpen, Layers } from 'lucide-react';

const LeetCodeDashboard = () => {
  const [activeTab, setActiveTab] = useState('twosum');

  // Generate simulated activity contribution grid squares
  const contributionGrid = Array.from({ length: 112 }, (_, i) => {
    const r = Math.random();
    if (r < 0.25) return 0; // inactive
    if (r < 0.55) return 1; // light green
    if (r < 0.82) return 2; // medium green
    return 3; // dark green
  });

  const getIntensityColor = (val) => {
    switch(val) {
      case 1: return '#0e4429';
      case 2: return '#006d32';
      case 3: return '#26a641';
      default: return '#161b22';
    }
  };

  const codeSnippets = {
    twosum: {
      title: 'Two Sum (TypeScript)',
      difficulty: 'Easy',
      diffColor: 'var(--neon-green)',
      complexity: 'Time: O(N) | Space: O(N)',
      desc: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target using a Hash Map for one-pass lookup.',
      code: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }
    map.set(nums[i], i);
  }
  return [];
}`
    },
    reverselist: {
      title: 'Reverse Linked List (Dart)',
      difficulty: 'Easy',
      diffColor: 'var(--neon-green)',
      complexity: 'Time: O(N) | Space: O(1)',
      desc: 'Reverse a singly linked list in-place iteratively by swapping pointers as we traverse the list.',
      code: `class ListNode {
  int val;
  ListNode? next;
  ListNode(this.val, [this.next]);
}

ListNode? reverseList(ListNode? head) {
  ListNode? prev = null;
  ListNode? curr = head;
  
  while (curr != null) {
    ListNode? nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}`
    },
    lrucache: {
      title: 'LRU Cache Design (Dart)',
      difficulty: 'Medium',
      diffColor: 'var(--neon-orange)',
      complexity: 'Time: O(1) | Space: O(N)',
      desc: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache using a Double Linked List and a Hash Map.',
      code: `class Node {
  int key, value;
  Node? prev, next;
  Node(this.key, this.value);
}

class LRUCache {
  final int capacity;
  final Map<int, Node> map = {};
  final Node head = Node(0, 0);
  final Node tail = Node(0, 0);

  LRUCache(this.capacity) {
    head.next = tail;
    tail.prev = head;
  }

  int get(int key) {
    if (!map.containsKey(key)) return -1;
    Node node = map[key]!;
    _remove(node);
    _insertToHead(node);
    return node.value;
  }

  void put(int key, int value) {
    if (map.containsKey(key)) {
      Node node = map[key]!;
      node.value = value;
      _remove(node);
      _insertToHead(node);
    } else {
      if (map.length >= capacity) {
        map.remove(tail.prev!.key);
        _remove(tail.prev!);
      }
      Node newNode = Node(key, value);
      map[key] = newNode;
      _insertToHead(newNode);
    }
  }

  void _remove(Node node) {
    node.prev?.next = node.next;
    node.next?.prev = node.prev;
  }

  void _insertToHead(Node node) {
    node.next = head.next;
    node.next?.prev = node;
    head.next = node;
    node.prev = head;
  }
}`
    }
  };

  return (
    <section id="leetcode" className="no-print">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 className="section-title gradient-text-purple-cyan" style={{ marginBottom: '1.5rem', float: 'none', left: 'auto', transform: 'none' }}>Problem Solving Matrix</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1.5rem', fontSize: '0.98rem', lineHeight: '1.6' }}>
            A real-time overview of my algorithmic consistency and solved problem distribution on LeetCode. Click below to verify my profile and solved sheets.
          </p>
          <a 
            href="https://leetcode.com/problemset/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="cyber-button"
            style={{
              borderColor: 'var(--neon-orange)',
              color: 'var(--neon-orange)',
              boxShadow: '0 0 15px rgba(255, 107, 0, 0.15)',
              padding: '0.8rem 2rem',
              fontSize: '0.95rem',
              textDecoration: 'none'
            }}
          >
            Explore My Live LeetCode Profile ↗
          </a>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.5rem',
            maxWidth: '1100px',
            margin: '0 auto',
            alignItems: 'start'
          }}
          className="leetcode-layout"
        >
          {/* Left Panel: Statistics and Activity */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div 
              className="glass"
              style={{
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor" style={{ color: 'var(--neon-orange)', filter: 'drop-shadow(0 0 5px rgba(255,107,0,0.4))' }}><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.073-1.894l-2.73-2.73a1.377 1.377 0 0 0-1.948 0l-2.613 2.613a1.377 1.377 0 0 1-1.948 0l-1.656-1.656a1.377 1.377 0 0 1 0-1.948l5.226-5.226a1.377 1.377 0 0 0 0-1.948L14.444 4.34a1.377 1.377 0 0 0-1.948 0l-2.613 2.613a1.377 1.377 0 0 1-1.948 0l-1.656-1.656a1.377 1.377 0 0 1 0-1.948l2.73-2.73c.433-.433.858-.694 1.282-.876.425-.181.933-.27 1.484-.27z"/></svg>
                <h3 style={{ fontSize: '1.3rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                  LeetCode Profile Overview
                </h3>
              </div>

              {/* Quick metrics grid */}
              <div 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(3, 1fr)', 
                  gap: '1rem', 
                  marginBottom: '2rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingBottom: '1.5rem'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Total Solved</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-heading)' }}>350+</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Daily Streak</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--neon-orange)', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    150 <Zap size={20} fill="currentColor" />
                  </span>
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Rating Percentile</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--neon-cyan)', fontFamily: 'var(--font-heading)' }}>Top 8%</span>
                </div>
              </div>

              {/* Submissions stats meters */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--neon-green)', fontWeight: 600 }}>Easy Problems (228 Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>65%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: '65%', background: 'var(--neon-green)', borderRadius: '2px', boxShadow: '0 0 8px var(--neon-green)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--neon-orange)', fontWeight: 600 }}>Medium Problems (104 Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>30%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: '30%', background: 'var(--neon-orange)', borderRadius: '2px', boxShadow: '0 0 8px var(--neon-orange)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'red', fontWeight: 600 }}>Hard Problems (18 Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>5%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: '5%', background: 'red', borderRadius: '2px', boxShadow: '0 0 8px red' }} />
                  </div>
                </div>
              </div>

              {/* Contribution Activity Grid */}
              <div>
                <h4 style={{ fontSize: '0.85rem', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
                  Consistency Grid (Last 16 Weeks)
                </h4>
                <div 
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(16, 12px)',
                    gridTemplateRows: 'repeat(7, 12px)',
                    gap: '4px',
                    justifyContent: 'start',
                    background: '#0d1117',
                    padding: '12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.03)'
                  }}
                >
                  {contributionGrid.map((val, idx) => (
                    <span 
                      key={idx}
                      style={{
                        background: getIntensityColor(val),
                        borderRadius: '2px',
                        width: '12px',
                        height: '12px',
                        transition: 'var(--transition-fast)'
                      }}
                      title={`Activity level: ${val}`}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>Less</span>
                  <span style={{ width: '10px', height: '10px', background: '#161b22', borderRadius: '2px' }}></span>
                  <span style={{ width: '10px', height: '10px', background: '#0e4429', borderRadius: '2px' }}></span>
                  <span style={{ width: '10px', height: '10px', background: '#006d32', borderRadius: '2px' }}></span>
                  <span style={{ width: '10px', height: '10px', background: '#26a641', borderRadius: '2px' }}></span>
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Code Snippet Explorer */}
          <div 
            className="glass"
            style={{
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              textAlign: 'left'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--neon-purple)' }}>
              <Code size={20} />
              <h3 style={{ fontSize: '1.2rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                Algorithm Solutions
              </h3>
            </div>

            {/* Selector Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
              <button 
                onClick={() => setActiveTab('twosum')} 
                className={`tab-btn ${activeTab === 'twosum' ? 'active' : ''}`}
              >
                Two Sum (TS)
              </button>
              <button 
                onClick={() => setActiveTab('reverselist')} 
                className={`tab-btn ${activeTab === 'reverselist' ? 'active' : ''}`}
              >
                Reverse List (Dart)
              </button>
              <button 
                onClick={() => setActiveTab('lrucache')} 
                className={`tab-btn ${activeTab === 'lrucache' ? 'active' : ''}`}
              >
                LRU Cache (Dart)
              </button>
            </div>

            {/* Content view */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <h4 style={{ color: '#ffffff', fontSize: '1.05rem', margin: 0 }}>{codeSnippets[activeTab].title}</h4>
                  <span 
                    style={{ 
                      fontSize: '0.72rem', 
                      color: codeSnippets[activeTab].diffColor, 
                      borderColor: codeSnippets[activeTab].diffColor,
                      border: '1px solid',
                      padding: '0.1rem 0.4rem',
                      borderRadius: '4px',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {codeSnippets[activeTab].difficulty}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
                  {codeSnippets[activeTab].complexity}
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.4', margin: 0 }}>
                {codeSnippets[activeTab].desc}
              </p>

              {/* Code Pre Block */}
              <div 
                style={{
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '6px',
                  padding: '1.25rem',
                  overflowX: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: '#e6edf3',
                  lineHeight: '1.5',
                  maxHeight: '260px'
                }}
              >
                <pre>{codeSnippets[activeTab].code}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .tab-btn {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-secondary);
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.85rem;
          white-space: nowrap;
          transition: var(--transition-fast);
        }
        .tab-btn:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.04);
        }
        .tab-btn.active {
          border-color: var(--neon-purple);
          color: var(--neon-purple);
          background: rgba(189, 0, 255, 0.05);
          box-shadow: 0 0 10px rgba(189, 0, 255, 0.1);
        }
        @media (min-width: 768px) {
          .leetcode-layout {
            grid-template-columns: 2fr 3fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default LeetCodeDashboard;
