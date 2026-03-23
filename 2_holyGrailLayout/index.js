'use strict';

console.log(this)
function x() {
  console.log(this);
}

x();

const y = () => {
  console.log(this);
}

y();
