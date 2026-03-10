function a() {
  console.log("a");
}

const b = function () {
  console.log("b");
};

const c = new Function('console.log("c");');

const d = () => {
  console.log("d");
};

a();
b();
c();
d();
