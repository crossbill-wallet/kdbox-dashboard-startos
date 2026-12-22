import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_4_0_0 = VersionInfo.of({
  version: '0.4.0:0',
  releaseNotes: {
    en_US:
      'Crossbill Mining Dashboard 0.4.0: a new action, Convert a KD Box. Enter a new original KD Box’s IP address and your pool settings, and the package signs in over SSH, copies the kd-video800.sh script by Mining Degen to the miner, runs its installer, starts BLAKE2b mining and adds the miner to the dashboard, with nothing pasted into a terminal. The script is downloaded from Mining Degen’s gist at one fixed revision and checked before it is used. On stock firmware 2.2.1, where SSH is switched off, the action starts it through the miner’s own page and keeps it on after restarts. A box that is already converted keeps its mining setup. Your miners, password and paired Crossbill apps are kept.',
    es_ES:
      'Crossbill Mining Dashboard 0.4.0: una acción nueva, Convertir una KD Box. Introduzca la dirección IP de una KD Box original nueva y los datos de su pool, y el paquete inicia sesión por SSH, copia al minero el script kd-video800.sh de Mining Degen, ejecuta su instalador, empieza a minar BLAKE2b y añade el minero al panel, sin pegar nada en una terminal. El script se descarga del gist de Mining Degen en una revisión fija y se comprueba antes de usarlo. En el firmware de fábrica 2.2.1, donde el SSH está apagado, la acción lo activa desde la propia página del minero y lo mantiene activo tras los reinicios. Una caja ya convertida conserva su configuración de minado. Se conservan sus mineros, su contraseña y las aplicaciones Crossbill vinculadas.',
    de_DE:
      'Crossbill Mining Dashboard 0.4.0: eine neue Aktion, KD Box umstellen. Geben Sie die IP-Adresse einer neuen originalen KD Box und Ihre Pool-Einstellungen ein; das Paket meldet sich per SSH an, kopiert das Skript kd-video800.sh von Mining Degen auf den Miner, führt dessen Installer aus, startet das BLAKE2b-Mining und fügt den Miner dem Dashboard hinzu, ohne dass etwas in ein Terminal eingefügt wird. Das Skript wird in einer festen Revision aus dem Gist von Mining Degen geladen und vor der Verwendung geprüft. Bei der Werksfirmware 2.2.1, wo SSH abgeschaltet ist, startet die Aktion es über die eigene Seite des Miners und hält es nach Neustarts eingeschaltet. Eine bereits umgestellte Box behält ihre Mining-Einrichtung. Ihre Miner, Ihr Passwort und gekoppelte Crossbill-Apps bleiben erhalten.',
    pl_PL:
      'Crossbill Mining Dashboard 0.4.0: nowa akcja, Przestaw KD Box. Wpisz adres IP nowej oryginalnej KD Box i ustawienia swojej puli, a pakiet zaloguje się przez SSH, skopiuje na koparkę skrypt kd-video800.sh autorstwa Mining Degen, uruchomi jego instalator, rozpocznie kopanie BLAKE2b i doda koparkę do panelu, bez wklejania czegokolwiek w terminalu. Skrypt jest pobierany z gista Mining Degen w jednej stałej wersji i sprawdzany przed użyciem. W fabrycznym oprogramowaniu 2.2.1, gdzie SSH jest wyłączone, akcja uruchamia je przez własną stronę koparki i utrzymuje włączone po restartach. Koparka już przestawiona zachowuje swoje ustawienia kopania. Twoje koparki, hasło i sparowane aplikacje Crossbill zostają.',
    fr_FR:
      'Crossbill Mining Dashboard 0.4.0 : une nouvelle action, Convertir une KD Box. Saisissez l’adresse IP d’une KD Box d’origine neuve et les réglages de votre pool : le paquet se connecte en SSH, copie sur le mineur le script kd-video800.sh de Mining Degen, lance son installateur, démarre le minage BLAKE2b et ajoute le mineur au tableau de bord, sans rien coller dans un terminal. Le script est téléchargé depuis le gist de Mining Degen à une révision fixe et vérifié avant usage. Sur le firmware d’origine 2.2.1, où le SSH est coupé, l’action le démarre depuis la page du mineur et le garde actif après les redémarrages. Une box déjà convertie garde sa configuration de minage. Vos mineurs, votre mot de passe et les applications Crossbill associées sont conservés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
