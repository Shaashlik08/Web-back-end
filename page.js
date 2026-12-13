function renderPage({ result, errors = {} } = {}) {
  const resultBlock = result
    ? `<p class="result ${result.category.className}">
         BMI: <strong>${result.bmi.toFixed(1)}</strong> (${result.category.name})
       </p>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <h1>BMI Calculator</h1>
    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight, kg</label>
      <input type="number" id="weight" name="weight" step="any" class="${errors.weight ? 'invalid' : ''}">
      <p class="error" id="weight-error">${errors.weight || ''}</p>

      <label for="height">Height, m (for example 1.70)</label>
      <input type="number" id="height" name="height" step="0.01" class="${errors.height ? 'invalid' : ''}">
      <p class="error" id="height-error">${errors.height || ''}</p>

      <button type="submit">Calculate</button>
    </form>
    ${resultBlock}
  </main>

     <script>
    history.replaceState(null, '', '/');

    ['weight', 'height'].forEach((name) => {
      document.getElementById(name).value = sessionStorage.getItem(name) || '';
      sessionStorage.removeItem(name);
    });

    document.getElementById('bmi-form').addEventListener('submit', (event) => {
      ['weight', 'height'].forEach((name) => {
        const input = document.getElementById(name);
        const isValid = Number(input.value) > 0;

        sessionStorage.setItem(name, input.value);
        input.classList.toggle('invalid', !isValid);
        document.getElementById(name + '-error').textContent =
          isValid ? '' : 'Enter a ' + name + ' greater than 0';

        if (!isValid) event.preventDefault();
      });
    });
  </script>
</body>
</html>`;
}

module.exports = renderPage;
