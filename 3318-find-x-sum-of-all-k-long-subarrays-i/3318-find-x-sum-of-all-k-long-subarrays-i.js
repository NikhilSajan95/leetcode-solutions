/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function(nums, k, x) {
    let n = nums.length;
    let freq = new Map();
    let answer = [];

    function calculateXSum() {
        let arr = [...freq.entries()];

        arr.sort((a, b) => {
            return b[1] - a[1] || b[0] - a[0];
        });

        let sum = 0;

        for (let i = 0; i < Math.min(x, arr.length); i++) {
            sum += arr[i][0] * arr[i][1];
        }

        return sum;
    }

    // Build the first window
    for (let i = 0; i < k; i++) {
        freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
    }

    answer.push(calculateXSum());

    // Slide the window
    for (let i = k; i < n; i++) {
        let outgoing = nums[i - k];
        let incoming = nums[i];

        // Remove outgoing element
        freq.set(outgoing, freq.get(outgoing) - 1);

        if (freq.get(outgoing) === 0) {
            freq.delete(outgoing);
        }

        // Add incoming element
        freq.set(incoming, (freq.get(incoming) || 0) + 1);

        answer.push(calculateXSum());
    }

    return answer;
};