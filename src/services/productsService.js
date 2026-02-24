export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("/data.json")
        .then((r) => r.json())
        .then((data) => resolve(data));
    }, 500);
  });
}

export function getProductById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("/data.json")
        .then((r) => r.json())
        .then((data) => {
          const found = data.find((p) => String(p.id) === String(id));
          resolve(found);
        });
    }, 500);
  });
}
export function getProductsByCategory(categoryId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("/data.json")
        .then((r) => r.json())
        .then((data) => {
          const filtered = data.filter(
            (p) => String(p.category).toLowerCase() === String(categoryId).toLowerCase()
          );
          resolve(filtered);
        });
    }, 500);
  });
}