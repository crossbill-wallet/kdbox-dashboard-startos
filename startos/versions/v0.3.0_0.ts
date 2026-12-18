import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_3_0_0 = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US:
      'Now the Crossbill Mining Dashboard (was KD Box Dashboard), version 0.3.0. It also shows Goldshell miners on stock firmware, such as the HS Box in its blake2b(SC) mode: choose that kind under Add a miner and enter the IP address. They are read through the miner’s own web page, with nothing installed on the miner and no SSH. Stop and Resume switch the miner’s idle power plan and need its dashboard password. Converted KD Boxes work as before, and your miners, password and paired Crossbill apps are kept.',
    es_ES:
      'Ahora es Crossbill Mining Dashboard (antes KD Box Dashboard), versión 0.3.0. También muestra mineros Goldshell con firmware de fábrica, como la HS Box en su modo blake2b(SC): elija ese tipo en Añadir un minero e introduzca la dirección IP. Se leen a través de la propia página web del minero, sin instalar nada en él y sin SSH. Detener y Reanudar cambian el plan de energía en reposo del minero y necesitan la contraseña de su panel. Las KD Box convertidas funcionan como antes, y se conservan sus mineros, su contraseña y las aplicaciones Crossbill vinculadas.',
    de_DE:
      'Jetzt das Crossbill Mining Dashboard (bisher KD Box Dashboard), Version 0.3.0. Es zeigt auch Goldshell-Miner mit Original-Firmware, etwa die HS Box im Modus blake2b(SC): Wählen Sie diese Art unter Miner hinzufügen und geben Sie die IP-Adresse ein. Sie werden über die eigene Webseite des Miners gelesen, ohne etwas auf dem Miner zu installieren und ohne SSH. Anhalten und Fortsetzen schalten den Leerlauf-Energieplan des Miners um und brauchen dessen Dashboard-Passwort. Umgestellte KD Boxen funktionieren wie bisher; Ihre Miner, Ihr Passwort und gekoppelte Crossbill-Apps bleiben erhalten.',
    pl_PL:
      'Teraz Crossbill Mining Dashboard (wcześniej KD Box Dashboard), wersja 0.3.0. Pokazuje też koparki Goldshell na fabrycznym oprogramowaniu, takie jak HS Box w trybie blake2b(SC): wybierz ten rodzaj w Dodaj koparkę i wpisz adres IP. Są odczytywane przez własną stronę koparki, bez instalowania czegokolwiek na niej i bez SSH. Zatrzymaj i Wznów przełączają plan zasilania bezczynności koparki i wymagają hasła jej panelu. Przestawione KD Box działają jak dotąd, a Twoje koparki, hasło i sparowane aplikacje Crossbill zostają.',
    fr_FR:
      'Désormais Crossbill Mining Dashboard (auparavant KD Box Dashboard), version 0.3.0. Il affiche aussi les mineurs Goldshell sous firmware d’origine, comme la HS Box en mode blake2b(SC) : choisissez ce type dans Ajouter un mineur et saisissez l’adresse IP. Ils sont lus via la page web du mineur, sans rien installer dessus et sans SSH. Arrêter et Reprendre basculent le plan d’alimentation au repos du mineur et nécessitent le mot de passe de son tableau de bord. Les KD Box converties fonctionnent comme avant, et vos mineurs, votre mot de passe et les applications Crossbill associées sont conservés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
