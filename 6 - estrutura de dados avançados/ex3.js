class BTreeNode {
    constructor(leaf = false) {
        this.leaf = leaf;
        this.keys = [];
        this.children = [];
    }
}

class BTree {
    constructor(t) {
        this.root = new BTreeNode(true);
        this.t = t;
    }

    insert(key) {
        let root = this.root;
        if (root.keys.length === 2 * this.t - 1) {
            let newNode = new BTreeNode();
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
        let newNode = new BTreeNode(fullNode.leaf);
        
        parent.keys.splice(i, 0, fullNode.keys[t - 1]);
        parent.children.splice(i + 1, 0, newNode);

        newNode.keys = fullNode.keys.splice(t, t - 1);
        if (!fullNode.leaf) {
            newNode.children = fullNode.children.splice(t, t);
        }
        fullNode.keys.pop();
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
            }
            this.insertNonFull(node.children[i], key);
        }
    }

    showStructure(node = this.root, indent = "") {
        console.log(indent + "[" + node.keys.join(",") + "]");
        if (!node.leaf) {
            node.children.forEach(child => this.showStructure(child, indent + "  "));
        }
    }

    removeSimple(key) {
        console.log(`\nRemovendo "${key}" (Simulado para B-Tree t=3)...`);
        this.removeNode(this.root, key);
    }

    removeNode(node, key) {
        let i = node.keys.indexOf(key);
        if (i !== -1) {
            node.keys.splice(i, 1);
        } else if (!node.leaf) {
            for (let child of node.children) this.removeNode(child, key);
        }
    }
}

const btree = new BTree(3);
const valuesToInsert = [10, 20, 5, 6, 12, 30, 7, 17];

valuesToInsert.forEach(v => {
    console.log(`\nInserindo ${v}...`);
    btree.insert(v);
    btree.showStructure();
});

btree.removeSimple(6);
btree.showStructure();
btree.removeSimple(17);
btree.showStructure();
