let familyTree = {
  text: { name: "Ihsan Maulana", title: "Saya" },
  children: []
};

// Render Tree
function renderTree() {
  document.getElementById("tree-container").innerHTML = "";

  new Treant({
    chart: {
      container: "#tree-container",
      rootOrientation: "NORTH",
      nodeAlign: "CENTER",
      levelSeparation: 60,
      siblingSeparation: 40,
      subtreeSeparation: 60,
      connectors: { type: "step" },
      node: { HTMLclass: "node" }
    },
    nodeStructure: familyTree
  });

  updatePersonDropdown();
}

// Recursive search
function findNode(node, name) {
  if (node.text.name === name) return node;
  if (!node.children) return null;

  for (let child of node.children) {
    const found = findNode(child, name);
    if (found) return found;
  }
  return null;
}

// Add Relation
function addRelation() {
  const selectedName = document.getElementById("personSelect").value;
  const relation = document.getElementById("relationType").value;
  const newName = document.getElementById("newName").value.trim();

  if (!newName) {
    alert("Nama tidak boleh kosong!");
    return;
  }

  const selectedNode = findNode(familyTree, selectedName);

  if (!selectedNode) {
    alert("Node tidak ditemukan!");
    return;
  }

  if (relation === "child") {
    selectedNode.children.push({
      text: { name: newName, title: "Anak" },
      children: []
    });
  }

  if (relation === "sibling") {
    const parent = findParent(familyTree, selectedName);
    if (!parent) {
      alert("Root tidak bisa punya sibling.");
      return;
    }
    parent.children.push({
      text: { name: newName, title: "Saudara" },
      children: []
    });
  }

  if (relation === "parent") {
    familyTree = {
      text: { name: newName, title: "Orang Tua" },
      children: [familyTree]
    };
  }

  if (relation === "partner") {
    selectedNode.text.name += " ❤️ " + newName;
  }

  document.getElementById("newName").value = "";
  saveTree();
  renderTree();
}

// Find Parent Node
function findParent(node, childName, parent = null) {
  if (node.text.name === childName) return parent;

  if (!node.children) return null;

  for (let child of node.children) {
    const found = findParent(child, childName, node);
    if (found) return found;
  }
  return null;
}

// Delete Person
function deletePerson() {
  const selectedName = document.getElementById("personSelect").value;

  if (selectedName === familyTree.text.name) {
    alert("Root tidak bisa dihapus.");
    return;
  }

  removeNode(familyTree, selectedName);
  saveTree();
  renderTree();
}

function removeNode(node, name) {
  if (!node.children) return;

  node.children = node.children.filter(child => child.text.name !== name);

  for (let child of node.children) {
    removeNode(child, name);
  }
}

// Dropdown update
function updatePersonDropdown() {
  const select = document.getElementById("personSelect");
  select.innerHTML = "";

  const names = [];
  collectNames(familyTree, names);

  names.forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
}

function collectNames(node, arr) {
  arr.push(node.text.name);
  if (node.children) {
    node.children.forEach(child => collectNames(child, arr));
  }
}

// Local Storage
function saveTree() {
  localStorage.setItem("familyTreeData", JSON.stringify(familyTree));
}

function loadTree() {
  const data = localStorage.getItem("familyTreeData");
  if (data) {
    familyTree = JSON.parse(data);
  }
}

// Init
document.addEventListener("DOMContentLoaded", function () {
  loadTree();
  renderTree();
});
