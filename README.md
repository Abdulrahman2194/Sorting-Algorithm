# Interactive Sorting System Visualizer

A Python-based graphical user interface (GUI) application designed to visualize, demonstrate, and compare sorting algorithms in real time. This interactive educational tool allows users to explore how different sorting algorithms operate under customizable conditions, analyze their execution steps, and evaluate their efficiency through side-by-side performance comparisons.

---

## 🚀 Features

The application is structured into three dedicated main pages accessible via a central navigation interface:

### 1. 📖 Algorithm Descriptions Page
* **Detailed Theory & Documentation:** Comprehensive breakdowns of popular sorting algorithms including Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, and Heap Sort.
* **Complexity Analysis:** Summary tables displaying Best, Average, and Worst-case time complexities ($O(n)$, $O(n \log n)$, $O(n^2)$) alongside auxiliary space complexity.
* **Key Characteristics:** Explanations of algorithmic properties such as stability, adaptiveness, and memory consumption (in-place vs. out-of-place).

### 2. 🎮 Single Algorithm Execution Page
* **Custom Array Configuration:**
  * Adjust array size dynamically.
  * Generate randomized, nearly sorted, or reverse-sorted input arrays.
* **Algorithm Selection:** Select any algorithm from a dropdown menu to run on the configured dataset.
* **Speed & Animation Control:** Adjust real-time execution delay to observe individual operations step-by-step or run high-speed visualizations.
* **Live Operational Metrics:** Real-time visual tracking of key indices (active comparisons, swaps/overwrites) and live counters for operations and elapsed time.

### 3. ⚔️ Dual Algorithm Comparison Page
* **Side-by-Side Execution:** Select any two sorting algorithms and run them simultaneously on identical initial arrays.
* **Synchronized Visualization:** Observe step-by-step operational differences in real time across twin visual panels.
* **Empirical Benchmarking:** Compare execution metrics—including total comparisons, array writes/swaps, and elapsed time—to evaluate performance differences on various array sizes and distributions.

---

## 🛠️ Tech Stack & Dependencies

* **Language:** Python 3.8+
* **GUI Framework:** Tkinter / CustomTkinter
* **Data Visualization:** Matplotlib / Native Canvas Graphics

---

## 📥 Installation & Setup

### Prerequisites
Ensure Python 3.8 or higher is installed on your system. Verify installation by running:
```bash
python --version
