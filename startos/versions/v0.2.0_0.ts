import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_2_0_0 = VersionInfo.of({
  version: '0.2.0:0',
  releaseNotes: {
    en_US:
      'KD Box Dashboard 0.2.0: pair Crossbill Wallet. Pair Crossbill at the top of the page shows a QR code that the Mining tab in Crossbill 0.6 scans once. Crossbill then shows your miners and can stop and resume them, through Tor on an iPhone and inside the Start9 for Crossbill on StartOS. Each paired app is listed on the page, with Remove to cut it off. The code carries this service’s onion address, which the package now passes to the dashboard.',
    es_ES:
      'KD Box Dashboard 0.2.0: vincule Crossbill Wallet. Vincular Crossbill, arriba en la página, muestra un código QR que la pestaña Minería de Crossbill 0.6 escanea una vez. Crossbill muestra entonces sus mineros y puede detenerlos y reanudarlos, a través de Tor en un iPhone y dentro del Start9 para Crossbill en StartOS. Cada aplicación vinculada aparece en la página, con Quitar para cortarle el acceso. El código lleva la dirección onion de este servicio, que el paquete ahora pasa al panel.',
    de_DE:
      'KD Box Dashboard 0.2.0: Crossbill Wallet koppeln. Crossbill koppeln oben auf der Seite zeigt einen QR-Code, den der Tab Mining in Crossbill 0.6 einmal scannt. Crossbill zeigt dann Ihre Miner und kann sie anhalten und fortsetzen, über Tor auf einem iPhone und innerhalb des Start9 für Crossbill auf StartOS. Jede gekoppelte App steht auf der Seite, mit Entfernen, um sie sofort auszusperren. Der Code enthält die Onion-Adresse dieses Dienstes, die das Paket jetzt an das Dashboard übergibt.',
    pl_PL:
      'KD Box Dashboard 0.2.0: parowanie z Crossbill Wallet. Przycisk Sparuj Crossbill u góry strony pokazuje kod QR, który karta Kopanie w Crossbill 0.6 skanuje raz. Crossbill pokazuje wtedy Twoje koparki i może je zatrzymywać i wznawiać, przez Tor na iPhonie i wewnątrz Start9 dla Crossbill na StartOS. Każda sparowana aplikacja jest na stronie, z przyciskiem Usuń, który od razu odcina jej dostęp. Kod zawiera adres onion tej usługi, który pakiet przekazuje teraz do panelu.',
    fr_FR:
      'KD Box Dashboard 0.2.0 : associez Crossbill Wallet. Associer Crossbill, en haut de la page, affiche un code QR que l’onglet Minage de Crossbill 0.6 scanne une fois. Crossbill affiche alors vos mineurs et peut les arrêter et les relancer, via Tor sur un iPhone et à l’intérieur du Start9 pour Crossbill sur StartOS. Chaque application associée figure sur la page, avec Retirer pour lui couper l’accès aussitôt. Le code contient l’adresse onion de ce service, que le paquet transmet désormais au tableau de bord.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
