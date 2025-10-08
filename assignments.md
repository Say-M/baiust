## 🧩 **Tasks for Today’s Session**

### **1. useMemo Practice – Expensive Calculation**

Create a component called `ExpensiveCalculator`.

- Have an input field for a number.
- Use a slow calculation function (like a large loop or factorial) to compute something based on that number.
- Use `useMemo` to **cache** the calculated value.
- Add a “Toggle Theme” button to show that the result shouldn’t re-calculate when theme changes.

💡 _Goal:_ Understand how `useMemo` skips unnecessary re-computations.

---

### **2. useCallback Practice – Stable Function Reference**

Create two components: `Parent` and `Child`.

- In `Parent`, store a counter using `useState`.
- Pass a function from `Parent` to `Child` (like `increment`).
- Log when `Child` renders.
- First, do it **without** `useCallback` — observe that `Child` re-renders every time.
- Then wrap the function with `useCallback` and show how it prevents unnecessary re-renders.

💡 _Goal:_ Learn how `useCallback` keeps function references stable.

---

### **3. memo Practice – Skip Unnecessary Re-renders**

- Create a `UserCard` component that displays a user’s name and age.
- Wrap it with `React.memo`.
- From a parent component, update another piece of state (like a counter) — ensure that `UserCard` doesn’t re-render unless its props change.

💡 _Goal:_ Understand how `memo` skips re-rendering when props stay the same.

---

### **4. Combined Optimization Challenge**

Create a small app that shows:

- A counter (`useState`)
- A “Double Count” value using `useMemo`
- A button click handler using `useCallback`
- A child component wrapped with `memo`

💡 _Goal:_ Combine all concepts to see how they work together for performance optimization.
