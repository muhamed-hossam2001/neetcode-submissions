/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    
    maxPathSum(root) {
        let res = root.val
        const dfs = (root)=>{
            if(!root){
                return 0
            }

           const leftMax = dfs(root.left)
           const rightMax = dfs(root.right)

            const max = leftMax + rightMax + root.val
            if(max >res){
                res = max
            }

           return Math.max(leftMax+root.val,rightMax+root.val,0)

        }
        
        dfs(root)
        return res
    }
}
