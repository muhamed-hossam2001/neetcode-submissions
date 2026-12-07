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
    good=0
    goodNodes(root,max=root.val) {

       if(!root){
            return 0
       }

       if(root.val>=max){
            this.good++
            max = root.val
       }
          
       this.goodNodes(root.left,max)
       this.goodNodes(root.right,max)


       return this.good
    }
}
