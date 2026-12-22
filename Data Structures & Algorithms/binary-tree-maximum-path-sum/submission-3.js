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
       let res = -Infinity

       const dsf = (root)=>{
            if(!root){
                return 0
            }

            const leftMax = Math.max(dsf(root.left),0)
            const rightMax =  Math.max(dsf(root.right),0)

           const curres = leftMax + rightMax + root.val
           if(curres > res){
            res = curres
           }

           return Math.max(leftMax+root.val , rightMax +root.val)
       }

       dsf(root)
       return res
    }
}
