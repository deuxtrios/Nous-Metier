const create = async (credentials, job) => {
  try {
    let response = await fetch('/api/jobs', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: job,
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

const list = async (signal) => {
  try {
    let response = await fetch('/api/jobs', { method: 'GET', signal })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

const read = async (params, signal) => {
  try {
    let response = await fetch('/api/jobs/' + params.jobId, { method: 'GET', signal })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

const update = async (params, credentials, job) => {
  try {
    let response = await fetch('/api/jobs/' + params.jobId, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
      body: job,
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

const remove = async (params, credentials) => {
  try {
    let response = await fetch('/api/jobs/' + params.jobId, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + credentials.t,
      },
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { create, list, read, update, remove }
