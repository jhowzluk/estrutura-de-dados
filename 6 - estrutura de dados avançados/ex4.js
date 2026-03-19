class BPlusNode {
    constructor(leaf = false) {
        this.leaf = leaf;
        this.keys = [];
        this.children = [];
        this.next = null;
    }
}

class BPlusTree {
    constructor(t) {
        this.root = new BPlusNode(true);
        this.t = t;
    }

    insert(key) {
        let root = this.root;
        if (root.keys.length === 2 * this.t - 1) {
            let newNode = new BPlusNode();
            this.root = newNode;
            newNode.children.push(root);
            this.splitChild(newNode, 0);
            this.insertNonFull(newNode, key);
        } else {
            this.insertNonFull(root, key);
        }
    }

    splitChild(parent, i) {
        let t = this.t;
        let fullNode = parent.children[i];
        let newNode = new BPlusNode(fullNode.leaf);

        if (fullNode.leaf) {
            const splitPoint = t; 
            newNode.keys = fullNode.keys.splice(splitPoint);
            parent.keys.splice(i, 0, newNode.keys[0]);
            parent.children.splice(i + 1, 0, newNode);
            newNode.next = fullNode.next;
            fullNode.next = newNode;
        } else {
            parent.keys.splice(i, 0, fullNode.keys[t - 1]);
            parent.children.splice(i + 1, 0, newNode);
            newNode.keys = fullNode.keys.splice(t, t - 1);
            newNode.children = fullNode.children.splice(t, t);
            fullNode.keys.pop();
        }
    }

    insertNonFull(node, key) {
        let i = node.keys.length - 1;
        if (node.leaf) {
            while (i >= 0 && key < node.keys[i]) i--;
            node.keys.splice(i + 1, 0, key);
        } else {
            while (i >= 0 && key < node.keys[i]) i--;
            i++;
            if (node.children[i].keys.length === 2 * this.t - 1) {
                this.splitChild(node, i);
                if (key > node.keys[i]) i++;
                else if (key === node.keys[i]) i++;
            }
            this.insertNonFull(node.children[i], key);
        }
    }

    showStructure(node = this.root, indent = "") {
        console.log(`${indent}${node.leaf ? "(Folha)" : "(Interno)"} [${node.keys.join(",")}]`);
        if (!node.leaf) {
            node.children.forEach(child => this.showStructure(child, indent + "  "));
        }
    }
}

const bplus = new BPlusTree(2);
const values = [15, 5, 25, 10, 20, 30, 35];

values.forEach(v => {
    console.log(`\nInserindo ${v}...`);
    bplus.insert(v);
    bplus.showStructure();
});
