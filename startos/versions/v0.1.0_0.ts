import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_1_0_0 = VersionInfo.of({
  version: '0.1.0:0',
  releaseNotes: {
    en_US:
      'KD Box Dashboard 0.1.0, the first release: one page for your converted KD Box miners, with totals, each miner’s hashrate, shares, temperatures, fans and safety stops, Stop and Resume, an Edit button for a miner whose IP address changed, and a sign-in password from the Set Password action. Health checks report miners mining, total hashrate and the hottest chip.',
    es_ES:
      'KD Box Dashboard 0.1.0, la primera versión: una sola página para sus mineros KD Box convertidos, con totales, la tasa de hash de cada minero, acciones, temperaturas, ventiladores y paradas de seguridad, Detener y Reanudar, un botón Editar para un minero cuya dirección IP cambió, y una contraseña de inicio de sesión de la acción Establecer contraseña. Las comprobaciones de estado informan de los mineros que minan, la tasa de hash total y el chip más caliente.',
    de_DE:
      'KD Box Dashboard 0.1.0, die erste Version: eine Seite für Ihre umgestellten KD-Box-Miner, mit Summen, der Hashrate jedes Miners, Shares, Temperaturen, Lüftern und Sicherheitsabschaltungen, Anhalten und Fortsetzen, einer Schaltfläche Bearbeiten für einen Miner, dessen IP-Adresse sich geändert hat, und einem Anmeldepasswort aus der Aktion Passwort festlegen. Die Zustandsprüfungen melden schürfende Miner, die gesamte Hashrate und den heißesten Chip.',
    pl_PL:
      'KD Box Dashboard 0.1.0, pierwsze wydanie: jedna strona dla Twoich przestawionych koparek KD Box, z sumami, mocą obliczeniową każdej koparki, udziałami, temperaturami, wentylatorami i zatrzymaniami awaryjnymi, przyciskami Zatrzymaj i Wznów, przyciskiem Edytuj dla koparki, której adres IP się zmienił, oraz hasłem logowania z akcji Ustaw hasło. Testy stanu pokazują kopiące koparki, łączną moc obliczeniową i najgorętszy chip.',
    fr_FR:
      'KD Box Dashboard 0.1.0, la première version : une seule page pour vos mineurs KD Box convertis, avec les totaux, le taux de hachage de chaque mineur, les parts, les températures, les ventilateurs et les arrêts de sécurité, Arrêter et Reprendre, un bouton Modifier pour un mineur dont l’adresse IP a changé, et un mot de passe de connexion issu de l’action Définir le mot de passe. Les contrôles de santé indiquent les mineurs qui minent, le taux de hachage total et la puce la plus chaude.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
