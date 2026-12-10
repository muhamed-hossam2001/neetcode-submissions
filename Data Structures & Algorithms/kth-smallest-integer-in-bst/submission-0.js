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
     * @param {number} k
     * @return {number}
     */
    count = 0
    small = 0
    kthSmallest(root, k ) {

        const smallest =(node , k)=>{
            if(!node){
                return 
            }
            smallest(node.left , k)
            this.count++ 
            if (this.count == k){
                this.small = node.val
            }
            smallest(node.right , k)

        }

        smallest(root,k)

        return this.small
    }
}
