class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const n = nums.length;
        for(let i=0; i<n; i++){
            for(let j=i+1; j<n; j++){
                const sum = nums[i] + nums[j];
                if(sum === target){
                    return [i, j];
                }
            }
        }        
    }
}
