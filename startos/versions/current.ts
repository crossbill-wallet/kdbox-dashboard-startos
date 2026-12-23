import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.4.2:0',
  releaseNotes: {
    en_US:
      'Crossbill Mining Dashboard 0.4.2: fixes converted KD Boxes filling their own storage. The conversion script’s log grows without limit and fills the miner’s small storage in about a week, after which the miner can no longer save a pool change or record a safety stop. The dashboard now keeps that log short on every converted miner, automatically, and Convert a KD Box makes room before it writes anything. Your miners, password and paired Crossbill apps are kept.',
    es_ES:
      'Crossbill Mining Dashboard 0.4.2: corrige que las KD Box convertidas llenen su propio almacenamiento. El registro del script de conversión crece sin límite y llena el pequeño almacenamiento del minero en aproximadamente una semana; después el minero ya no puede guardar un cambio de pool ni registrar una parada de seguridad. El panel mantiene ahora ese registro corto en cada minero convertido, de forma automática, y Convertir una KD Box libera espacio antes de escribir nada. Se conservan sus mineros, su contraseña y las aplicaciones Crossbill vinculadas.',
    de_DE:
      'Crossbill Mining Dashboard 0.4.2: behebt, dass umgestellte KD Boxen ihren eigenen Speicher füllen. Das Protokoll des Umstellungsskripts wächst unbegrenzt und füllt den kleinen Speicher des Miners in etwa einer Woche; danach kann der Miner weder eine Pool-Änderung speichern noch eine Sicherheitsabschaltung festhalten. Das Dashboard hält dieses Protokoll jetzt auf jedem umgestellten Miner automatisch kurz, und KD Box umstellen schafft Platz, bevor etwas geschrieben wird. Ihre Miner, Ihr Passwort und gekoppelte Crossbill-Apps bleiben erhalten.',
    pl_PL:
      'Crossbill Mining Dashboard 0.4.2: naprawia zapełnianie własnej pamięci przez przestawione koparki KD Box. Dziennik skryptu przestawiającego rośnie bez ograniczeń i w około tydzień zapełnia małą pamięć koparki; potem koparka nie może już zapisać zmiany puli ani zarejestrować zatrzymania awaryjnego. Panel automatycznie utrzymuje teraz ten dziennik krótkim na każdej przestawionej koparce, a akcja Przestaw KD Box zwalnia miejsce, zanim cokolwiek zapisze. Twoje koparki, hasło i sparowane aplikacje Crossbill zostają.',
    fr_FR:
      'Crossbill Mining Dashboard 0.4.2 : corrige le remplissage de leur propre stockage par les KD Box converties. Le journal du script de conversion grossit sans limite et remplit le petit stockage du mineur en une semaine environ ; ensuite le mineur ne peut plus enregistrer un changement de pool ni consigner un arrêt de sécurité. Le tableau de bord garde désormais ce journal court sur chaque mineur converti, automatiquement, et Convertir une KD Box fait de la place avant d’écrire quoi que ce soit. Vos mineurs, votre mot de passe et les applications Crossbill associées sont conservés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
