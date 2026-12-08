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
     * @return {boolean}
     */
    isValidBST(root) {

        const valid =(node , left ,right)=>{
            if(!node){
                return true
            }
            if((left !=null && left >= node.val)||(right!=null && right<=node.val)){
                return false
            }

            return valid(node.left,left,node.val) && valid(node.right,node.val,right)
        }

        return valid(root,null , null)
    }
}
