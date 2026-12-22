const topic = new URLSearchParams(location.search).get('topic');
const services = new Map([
  ['custom', 'Custom software development'],
  ['amc', 'AMC for startups and enterprises'],
  ['hardware', 'Computer sales and setup']
]);
const service = document.querySelector('select[name="service"]');
if (service && services.has(topic)) service.value = services.get(topic);

