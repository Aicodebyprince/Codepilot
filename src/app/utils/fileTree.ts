import { FileNode } from '../data/mockData';

interface RemoveResult {
  nodes: FileNode[];
  removed: FileNode | null;
}

const cloneNode = (node: FileNode): FileNode => ({
  ...node,
  children: node.children?.map(cloneNode),
});

export const cloneTree = (nodes: FileNode[]): FileNode[] => nodes.map(cloneNode);

export const findNodeById = (nodes: FileNode[], id: string): FileNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

const removeNodeById = (nodes: FileNode[], id: string): RemoveResult => {
  let removed: FileNode | null = null;
  const next: FileNode[] = [];

  for (const node of nodes) {
    if (node.id === id) {
      removed = cloneNode(node);
      continue;
    }

    if (node.children) {
      const childResult = removeNodeById(node.children, id);
      if (childResult.removed) {
        removed = childResult.removed;
        next.push({ ...node, children: childResult.nodes });
        continue;
      }
    }

    next.push(cloneNode(node));
  }

  return { nodes: next, removed };
};

const insertNodeIntoFolder = (nodes: FileNode[], targetFolderId: string, toInsert: FileNode): { nodes: FileNode[]; inserted: boolean } => {
  let inserted = false;

  const next = nodes.map((node) => {
    if (node.id === targetFolderId && node.type === 'folder') {
      inserted = true;
      return { ...node, children: [...(node.children ?? []), toInsert] };
    }

    if (node.children) {
      const result = insertNodeIntoFolder(node.children, targetFolderId, toInsert);
      if (result.inserted) {
        inserted = true;
        return { ...node, children: result.nodes };
      }
    }

    return cloneNode(node);
  });

  return { nodes: next, inserted };
};

const containsDescendant = (node: FileNode, childId: string): boolean => {
  if (!node.children) return false;

  for (const child of node.children) {
    if (child.id === childId) return true;
    if (containsDescendant(child, childId)) return true;
  }

  return false;
};

export const moveNode = (
  nodes: FileNode[],
  sourceId: string,
  targetFolderId: string | null
): { nodes: FileNode[]; moved: boolean } => {
  if (sourceId === targetFolderId) {
    return { nodes, moved: false };
  }

  const sourceNode = findNodeById(nodes, sourceId);
  if (!sourceNode) {
    return { nodes, moved: false };
  }

  if (sourceNode.type === 'folder' && targetFolderId && containsDescendant(sourceNode, targetFolderId)) {
    return { nodes, moved: false };
  }

  const removedResult = removeNodeById(nodes, sourceId);
  if (!removedResult.removed) {
    return { nodes, moved: false };
  }

  if (!targetFolderId) {
    return { nodes: [...removedResult.nodes, removedResult.removed], moved: true };
  }

  const insertedResult = insertNodeIntoFolder(removedResult.nodes, targetFolderId, removedResult.removed);
  if (!insertedResult.inserted) {
    return { nodes, moved: false };
  }

  return { nodes: insertedResult.nodes, moved: true };
};
