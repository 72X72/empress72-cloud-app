async function triggerMutation() {
  const res = await fetch('/mutate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trigger: 'sovereign' })
  })
  const data = await res.json()
  document.getElementById('output').textContent = JSON.stringify(data, null, 2)
}
