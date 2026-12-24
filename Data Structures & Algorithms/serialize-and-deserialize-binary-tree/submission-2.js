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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */

    serialize(root) {
       const dsf =(root)=>{
        if(!root){return 'N'}

        return `${root.val},${dsf(root.left)},${dsf(root.right)}`
       }
        console.log(dsf(root))
       return dsf(root)
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        if(!data) return null
        const vals = data.split(',')
        let i = 0

        const dsf=()=>{
            if(i>=data.length)return null
            const val = vals[i++]
            if(val=='N') return null

            const node = new TreeNode(Number(val))
            node.left = dsf()
            node.right=dsf()

            return node
        }

        return dsf()
    }
}
