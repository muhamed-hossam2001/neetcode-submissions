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

            const leftMax = dsf(root.left)
            const rightMax =  dsf(root.right)

           const curres = leftMax + rightMax + root.val
           if(curres > res){
            res = curres
           }

           return Math.max(leftMax+root.val , rightMax +root.val, 0)
       }

       dsf(root)
       return res
    }
}
