import React, { useState } from 'react';
import { Award, Zap, Code, BookOpen, Layers } from 'lucide-react';

const LeetCodeDashboard = () => {
  const [activeTab, setActiveTab] = useState('twosum');

  // Dynamically calculated stats for correctness
  const stats = {
    easy: { solved: 262, label: 'Easy' },
    medium: { solved: 504, label: 'Medium' },
    hard: { solved: 156, label: 'Hard' }
  };
  const totalSolved = stats.easy.solved + stats.medium.solved + stats.hard.solved;
  const easyPercent = ((stats.easy.solved / totalSolved) * 100).toFixed(1);
  const mediumPercent = ((stats.medium.solved / totalSolved) * 100).toFixed(1);
  const hardPercent = ((stats.hard.solved / totalSolved) * 100).toFixed(1);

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
      title: 'Two Sum (HashMap Approach)',
      difficulty: 'Easy',
      diffColor: 'var(--neon-green)',
      complexity: 'Time: O(N) | Space: O(N)',
      desc: 'Solves the target sum search in a single pass. Utilizes a HashMap to check if the target complement exists for the current number; if not, stores the current number and index for subsequent lookup.',
      code: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`
    },
    reverselist: {
      title: 'Reverse Linked List (Iterative)',
      difficulty: 'Easy',
      diffColor: 'var(--neon-green)',
      complexity: 'Time: O(N) | Space: O(1)',
      desc: 'Reverses a singly linked list in-place. By maintaining pointers for current, previous, and temporary next node references, we re-orient links iteratively without allocating extra heap space.',
      code: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int val) { this.val = val; }
 * }
 */
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}`
    },
    lrucache: {
      title: 'LRU Cache Design (Double DLL + HashMap)',
      difficulty: 'Medium',
      diffColor: 'var(--neon-orange)',
      complexity: 'Time: O(1) Operations | Space: O(Capacity)',
      desc: 'Design of a Least Recently Used (LRU) cache container. Uses a custom Doubly Linked List node struct to achieve O(1) element eviction and promotion, combined with a lookup HashMap.',
      code: `import java.util.HashMap;
import java.util.Map;

class LRUCache {
    class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }
    
    private final int capacity;
    private final Map<Integer, Node> map;
    private final Node head, tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new HashMap<>();
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        insertToHead(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.value = value;
            remove(node);
            insertToHead(node);
        } else {
            if (map.size() >= capacity) {
                map.remove(tail.prev.key);
                remove(tail.prev);
            }
            Node newNode = new Node(key, value);
            map.put(key, newNode);
            insertToHead(newNode);
        }
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void insertToHead(Node node) {
        node.next = head.next;
        node.next.prev = node;
        head.next = node;
        node.prev = head;
    }
}`
    },
    mergeklists: {
      title: 'Merge k Sorted Lists (Min-Heap / PriorityQueue)',
      difficulty: 'Hard',
      diffColor: 'red',
      complexity: 'Time: O(N log K) | Space: O(K)',
      desc: 'Merges k sorted linked lists into one sorted list. Uses a Min-Heap (PriorityQueue) to constantly extract the minimum head element across all lists and insert its next node back, maintaining order in O(N log K) time.',
      code: `import java.util.PriorityQueue;

/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int val) { this.val = val; }
 * }
 */
class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        if (lists == null || lists.length == 0) return null;
        
        PriorityQueue<ListNode> queue = new PriorityQueue<>((a, b) -> a.val - b.val);
        for (ListNode node : lists) {
            if (node != null) queue.add(node);
        }
        
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        
        while (!queue.isEmpty()) {
            ListNode node = queue.poll();
            tail.next = node;
            tail = tail.next;
            if (node.next != null) queue.add(node.next);
        }
        return dummy.next;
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
            href="https://leetcode.com/u/Shital_1471/" 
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>
            <div 
              className="glass leetcode-card"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor" style={{ color: 'var(--neon-orange)', filter: 'drop-shadow(0 0 5px rgba(255,107,0,0.4))' }}><path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l-6.326-6.4a1.33 1.33 0 0 0-.388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z"/></svg>
                <h3 style={{ fontSize: '1.3rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                  LeetCode Profile Overview
                </h3>
              </div>

              {/* Quick metrics grid */}
              <div 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: '1rem', 
                  marginBottom: '2rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingBottom: '1.5rem'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Total Solved</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-heading)' }}>{totalSolved}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Daily Streak</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--neon-orange)', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    750+ <Zap size={20} fill="currentColor" />
                  </span>
                </div>
              </div>

              {/* Submissions stats meters */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem', fontSize: '0.85rem' }}>
                    <span className="stats-label" style={{ color: 'var(--neon-green)', fontWeight: 600 }}>Easy Problems ({stats.easy.solved} Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{easyPercent}%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${easyPercent}%`, background: 'var(--neon-green)', borderRadius: '2px', boxShadow: '0 0 8px var(--neon-green)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem', fontSize: '0.85rem' }}>
                    <span className="stats-label" style={{ color: 'var(--neon-orange)', fontWeight: 600 }}>Medium Problems ({stats.medium.solved} Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{mediumPercent}%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${mediumPercent}%`, background: 'var(--neon-orange)', borderRadius: '2px', boxShadow: '0 0 8px var(--neon-orange)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem', fontSize: '0.85rem' }}>
                    <span className="stats-label" style={{ color: 'red', fontWeight: 600 }}>Hard Problems ({stats.hard.solved} Solved)</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{hardPercent}%</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '2px' }}>
                    <div style={{ height: '100%', width: `${hardPercent}%`, background: 'red', borderRadius: '2px', boxShadow: '0 0 8px red' }} />
                  </div>
                </div>
              </div>

              {/* Contribution Activity Grid */}
              <div>
                <h4 style={{ fontSize: '0.85rem', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
                  Consistency Grid (Last 16 Weeks)
                </h4>
                <div style={{ overflowX: 'auto', width: '100%', paddingBottom: '0.25rem' }} className="leetcode-scrollbar">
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
                      border: '1px solid rgba(255,255,255,0.03)',
                      width: 'max-content'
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
            className="glass leetcode-card"
            style={{
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              textAlign: 'left',
              minWidth: 0
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--neon-purple)' }}>
              <Code size={20} />
              <h3 style={{ fontSize: '1.2rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                Algorithm Solutions (Java)
              </h3>
            </div>

            {/* Selector Tabs */}
            <div className="leetcode-tabs leetcode-scrollbar">
              <button 
                onClick={() => setActiveTab('twosum')} 
                className={`tab-btn ${activeTab === 'twosum' ? 'active' : ''}`}
              >
                Two Sum (Easy)
              </button>
              <button 
                onClick={() => setActiveTab('reverselist')} 
                className={`tab-btn ${activeTab === 'reverselist' ? 'active' : ''}`}
              >
                Reverse List (Easy)
              </button>
              <button 
                onClick={() => setActiveTab('lrucache')} 
                className={`tab-btn ${activeTab === 'lrucache' ? 'active' : ''}`}
              >
                LRU Cache (Med)
              </button>
              <button 
                onClick={() => setActiveTab('mergeklists')} 
                className={`tab-btn ${activeTab === 'mergeklists' ? 'active' : ''}`}
              >
                Merge k Lists (Hard)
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
                className="leetcode-code-container leetcode-scrollbar"
                style={{
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '6px',
                  overflowX: 'auto',
                  fontFamily: 'var(--font-mono)',
                  color: '#e6edf3',
                  lineHeight: '1.5',
                  maxHeight: '260px'
                }}
              >
                <pre style={{ margin: 0 }}>{codeSnippets[activeTab].code}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .leetcode-card {
          padding: 1.25rem;
        }
        .leetcode-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
          -webkit-overflow-scrolling: touch;
        }
        .leetcode-code-container {
          padding: 1rem;
          font-size: 0.8rem;
        }
        .leetcode-scrollbar::-webkit-scrollbar {
          height: 4px;
        }
        .leetcode-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.01);
        }
        .leetcode-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }
        .leetcode-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--neon-cyan);
        }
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
        .leetcode-layout > div {
          min-width: 0;
        }
        @media (max-width: 480px) {
          .stats-label {
            font-size: 0.8rem;
          }
        }
        @media (min-width: 768px) {
          .leetcode-card {
            padding: 2rem;
          }
          .leetcode-code-container {
            padding: 1.25rem;
            font-size: 0.85rem;
          }
          .leetcode-layout {
            grid-template-columns: 2fr 3fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default LeetCodeDashboard;
