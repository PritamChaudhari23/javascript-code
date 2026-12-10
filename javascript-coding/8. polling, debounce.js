// Q60: Polling with setInterval,clearInterval and fetch API
const makeRequestToServer = async () => {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  console.clear();
  console.log(data);
};

const pollingRequest = async (limit) => {
  let attempt = 1;
  await makeRequestToServer();

  let id = setInterval(async () => {
    if (attempt < limit) {
      await makeRequestToServer();
      attempt++;
    }

    if (attempt == limit) {
      console.clear();
      console.log("Maximum limit is reached");
      clearInterval(id);
    }
  }, 2000);
};

pollingRequest(5);

// ---------------------------------------------------------------------------------------------------
// Q61: Debounce function
function debounce(fn, delay) {
  let timer;

  return function () {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn();
    }, delay);
  };
}

// Usage
const search = debounce(() => {
  console.log("Searching...");
}, 500);

search();
search();
search();

// ---------------------------------------------------------------------------------------------------
// Q62: Throttle function
function throttle(fn, delay) {
  let lastCall = 0;

  return function () {
    const now = Date.now();

    if (now - lastCall >= delay) {
      fn();
      lastCall = now;
    }
  };
}

function submit() {
  console.log("Processing request...");
}

const throttledSubmit = throttle(submit, 2000);

// Simulate repeated clicks
throttledSubmit();
throttledSubmit();
throttledSubmit();

// ---------------------------------------------------------------------------------------------------
