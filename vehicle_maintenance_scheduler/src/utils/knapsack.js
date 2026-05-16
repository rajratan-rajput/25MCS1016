/**
 * Solves the 0/1 Knapsack problem using Dynamic Programming.
 * 
 * @param {Array} tasks - Array of objects, each containing Duration, Impact, TaskID
 * @param {number} mechanicHours - The maximum allowable duration
 * @returns {Object} - Contains selectedTasks, totalImpact, totalDuration, remainingHours
 */
const knapsack = (tasks, mechanicHours) => {
  const n = tasks.length;
  
  // Create a 2D DP array initialized to 0
  const dp = Array.from({ length: n + 1 }, () => Array(mechanicHours + 1).fill(0));

  // Build the DP table in bottom-up manner
  for (let i = 1; i <= n; i++) {
    const task = tasks[i - 1];
    const duration = task.Duration;
    const impact = task.Impact;

    for (let w = 1; w <= mechanicHours; w++) {
      if (duration <= w) {
        // Option 1: Include current task
        // Option 2: Exclude current task
        dp[i][w] = Math.max(impact + dp[i - 1][w - duration], dp[i - 1][w]);
      } else {
        // Can't include current task because its duration exceeds limit w
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Backtracking to find the selected tasks
  let res = dp[n][mechanicHours];
  let w = mechanicHours;
  const selectedTasks = [];
  let totalDuration = 0;

  for (let i = n; i > 0 && res > 0; i--) {
    // If res comes from the top row, the item was not included
    if (res === dp[i - 1][w]) {
      continue;
    } else {
      // This item is included
      const task = tasks[i - 1];
      selectedTasks.push(task);
      res = res - task.Impact;
      w = w - task.Duration;
      totalDuration += task.Duration;
    }
  }

  // Calculate total impact directly from the DP table's final cell
  const totalImpact = dp[n][mechanicHours];
  const remainingHours = mechanicHours - totalDuration;

  return {
    selectedTasks,
    totalImpact,
    totalDuration,
    remainingHours
  };
};

module.exports = knapsack;
