// Real WebAuthn Biometric Hardware Fingerprint Utility (Windows Hello / Touch ID / Android Biometrics)

const WEBAUTHN_CREDENTIAL_KEY = 'futureme_webauthn_credential_id';

export const isWebAuthnSupported = () => {
  return (
    window.PublicKeyCredential !== undefined &&
    typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function'
  );
};

// Check if hardware fingerprint sensor is available on device
export const isBiometricSensorAvailable = async () => {
  if (!isWebAuthnSupported()) return false;
  try {
    return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (e) {
    return false;
  }
};

// Register real device fingerprint (Windows Hello / Touch ID)
export const registerRealFingerprint = async (username = 'Keerthi') => {
  if (!isWebAuthnSupported()) {
    throw new Error('Biometric hardware authentication not supported on this browser.');
  }

  const userId = new Uint8Array(16);
  window.crypto.getRandomValues(userId);

  const challenge = new Uint8Array(32);
  window.crypto.getRandomValues(challenge);

  const publicKeyCredentialCreationOptions = {
    challenge: challenge,
    rp: {
      name: 'Future Me Security',
      id: window.location.hostname
    },
    user: {
      id: userId,
      name: username,
      displayName: `${username} (Future Me)`
    },
    pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
    authenticatorSelection: {
      authenticatorAttachment: 'platform',
      userVerification: 'required'
    },
    timeout: 60000
  };

  const credential = await navigator.credentials.create({
    publicKey: publicKeyCredentialCreationOptions
  });

  if (credential) {
    const rawId = Array.from(new Uint8Array(credential.rawId));
    localStorage.setItem(WEBAUTHN_CREDENTIAL_KEY, JSON.stringify(rawId));
    return credential;
  }
  throw new Error('Biometric registration was cancelled.');
};

// Verify real device fingerprint to unlock
export const authenticateRealFingerprint = async () => {
  if (!isWebAuthnSupported()) {
    throw new Error('Biometric hardware authentication not supported on this browser.');
  }

  const challenge = new Uint8Array(32);
  window.crypto.getRandomValues(challenge);

  const rawIdArray = JSON.parse(localStorage.getItem(WEBAUTHN_CREDENTIAL_KEY) || '[]');
  const credentialId = new Uint8Array(rawIdArray);

  const getCredentialOptions = {
    challenge: challenge,
    timeout: 60000,
    userVerification: 'required'
  };

  if (credentialId.length > 0) {
    getCredentialOptions.allowCredentials = [
      {
        id: credentialId,
        type: 'public-key',
        transports: ['internal']
      }
    ];
  }

  const assertion = await navigator.credentials.get({
    publicKey: getCredentialOptions
  });

  if (assertion) {
    return true;
  }
  throw new Error('Fingerprint verification failed.');
};

export const hasRegisteredFingerprint = () => {
  return !!localStorage.getItem(WEBAUTHN_CREDENTIAL_KEY);
};
