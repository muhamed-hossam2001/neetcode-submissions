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

           const leftMax = Math.max(dfs(root.left),0)
           const rightMax = Math.max(dfs(root.right),0)

           res = Math.max(res,root.val+leftMax+rightMax) 

           return Math.max(leftMax+root.val,rightMax+root.val)

        }
        
        dfs(root)
        return res
    }
}
