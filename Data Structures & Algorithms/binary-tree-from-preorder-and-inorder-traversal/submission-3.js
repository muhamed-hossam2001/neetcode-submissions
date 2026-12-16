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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
       
       const inorderMap = new Map()
       for(let i =0 ; i< inorder.length ; i++){
        inorderMap.set(inorder[i],i)
       }

       let preorderIndex = 0

       const helper = (start,end)=>{
            if(start>end){
                return null
            }
            const rootval = preorder[preorderIndex++]
            const root = new TreeNode(rootval)
            const mid = inorderMap.get(rootval)

            root.left = helper(start,mid-1)
            root.right= helper(mid+1,end)

            return root 
       }

       return helper(0,inorder.length-1)
    }
}
