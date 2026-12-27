export const AUTH_STORAGE_KEYS = {
  accessToken: 'skypro-music-token',
  refreshToken: 'skypro-music-refresh-token',
  user: 'skypro-music-user',
}

export function normalizeSession(session) {
  const accessToken =
    typeof session?.accessToken === 'string'
      ? session.accessToken.trim()
      : ''

  if (!accessToken) {
    return null
  }

  return {
    accessToken,
    refreshToken:
      typeof session.refreshToken === 'string'
        ? session.refreshToken
        : '',
    user: session.user ?? null,
  }
}

export function parseStoredUser(value) {
  if (!value) {
    return null
  }

  try {
    const parsedUser = JSON.parse(value)

    return parsedUser && typeof parsedUser === 'object'
      ? parsedUser
      : null
  } catch {
    return null
  }
}

export function readStoredSession(storage) {
  const accessToken = storage.getItem(AUTH_STORAGE_KEYS.accessToken)

  if (!accessToken) {
    return null
  }

  return {
    accessToken,
    refreshToken:
      storage.getItem(AUTH_STORAGE_KEYS.refreshToken) ?? '',
    user: parseStoredUser(
      storage.getItem(AUTH_STORAGE_KEYS.user),
    ),
  }
}

export function writeStoredSession(storage, session) {
  storage.setItem(
    AUTH_STORAGE_KEYS.accessToken,
    session.accessToken,
  )

  storage.setItem(
    AUTH_STORAGE_KEYS.refreshToken,
    session.refreshToken,
  )

  storage.setItem(
    AUTH_STORAGE_KEYS.user,
    JSON.stringify(session.user),
  )
}

export function clearStoredSession(storage) {
  storage.removeItem(AUTH_STORAGE_KEYS.accessToken)
  storage.removeItem(AUTH_STORAGE_KEYS.refreshToken)
  storage.removeItem(AUTH_STORAGE_KEYS.user)
}
