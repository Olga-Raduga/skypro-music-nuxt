import {
  AUTH_STORAGE_KEYS,
  clearStoredSession,
  normalizeSession,
  parseStoredUser,
  readStoredSession,
  writeStoredSession,
} from '~/utils/auth-storage'

function createStorage() {
  const values = new Map()

  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null
    },

    setItem(key, value) {
      values.set(key, String(value))
    },

    removeItem(key) {
      values.delete(key)
    },
  }
}

describe('auth storage utilities', () => {
  it('creates a valid session', () => {
    expect(
      normalizeSession({
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
        user: {
          email: 'test@test.ru',
        },
      }),
    ).toEqual({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      user: {
        email: 'test@test.ru',
      },
    })
  })

  it('returns null for a session without access token', () => {
    expect(
      normalizeSession({
        user: {
          email: 'test@test.ru',
        },
      }),
    ).toBeNull()
  })

  it('parses a valid stored user', () => {
    expect(
      parseStoredUser('{"email":"test@test.ru"}'),
    ).toEqual({
      email: 'test@test.ru',
    })
  })

  it('returns null for empty or invalid stored user', () => {
    expect(parseStoredUser(null)).toBeNull()
    expect(parseStoredUser('invalid-json')).toBeNull()
    expect(parseStoredUser('null')).toBeNull()
    expect(parseStoredUser('[]')).toEqual([])
  })

  it('writes and reads a session', () => {
    const storage = createStorage()
    const session = {
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      user: {
        email: 'test@test.ru',
      },
    }

    writeStoredSession(storage, session)

    expect(
      readStoredSession(storage),
    ).toEqual(session)
  })

  it('returns null when access token is missing', () => {
    const storage = createStorage()

    expect(readStoredSession(storage)).toBeNull()
  })

  it('returns null user when stored user is invalid', () => {
    const storage = createStorage()

    storage.setItem(
      AUTH_STORAGE_KEYS.accessToken,
      'access-token',
    )
    storage.setItem(
      AUTH_STORAGE_KEYS.user,
      'invalid-json',
    )

    expect(readStoredSession(storage)).toEqual({
      accessToken: 'access-token',
      refreshToken: '',
      user: null,
    })
  })

  it('clears all session values', () => {
    const storage = createStorage()

    writeStoredSession(storage, {
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      user: {
        email: 'test@test.ru',
      },
    })

    clearStoredSession(storage)

    expect(readStoredSession(storage)).toBeNull()
    expect(
      storage.getItem(AUTH_STORAGE_KEYS.refreshToken),
    ).toBeNull()
    expect(
      storage.getItem(AUTH_STORAGE_KEYS.user),
    ).toBeNull()
  })
})
