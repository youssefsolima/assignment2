var findKthPositive = function(arr, k) {
    let n = arr.length;
    for (let i = 0; i < n; i++) {
        let missingBefore = arr[i] - (i + 1);
        if (missingBefore >= k) {
        return k + i;
}}
    return k + n;
};
