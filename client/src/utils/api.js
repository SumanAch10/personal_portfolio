const BASE_URL = '/api'

export async function submitContact(data) {
  const response = await fetch(`${BASE_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.error || 'Something went wrong. Please try again.')
  }

  return json
}
