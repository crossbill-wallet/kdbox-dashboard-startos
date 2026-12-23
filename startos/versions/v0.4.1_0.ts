import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v_0_4_1_0 = VersionInfo.of({
  version: '0.4.1:0',
  releaseNotes: {
    en_US:
      'Crossbill Mining Dashboard 0.4.1: Convert a KD Box can now change the pool of a box that is already converted. Run it with the new pool details and it updates them and restarts mining. It also checks that the pool accepted the miner’s connection and says so plainly when a wrong address or port was entered. A KD Box on firmware 2.2.3 or 2.2.4 now gets steps for going back to 2.2.1, which the action needs. Your miners, password and paired Crossbill apps are kept.',
    es_ES:
      'Crossbill Mining Dashboard 0.4.1: Convertir una KD Box ahora puede cambiar el pool de una caja ya convertida. Ejecútela con los nuevos datos del pool y los actualiza y reinicia el minado. También comprueba que el pool aceptó la conexión del minero y lo indica con claridad cuando se introdujo una dirección o un puerto incorrectos. Una KD Box con firmware 2.2.3 o 2.2.4 recibe ahora los pasos para volver a la 2.2.1, que la acción necesita. Se conservan sus mineros, su contraseña y las aplicaciones Crossbill vinculadas.',
    de_DE:
      'Crossbill Mining Dashboard 0.4.1: KD Box umstellen kann jetzt den Pool einer bereits umgestellten Box ändern. Führen Sie die Aktion mit den neuen Pool-Angaben aus; sie übernimmt sie und startet das Mining neu. Außerdem prüft sie, ob der Pool die Verbindung des Miners angenommen hat, und meldet klar, wenn eine falsche Adresse oder ein falscher Port eingegeben wurde. Für eine KD Box mit Firmware 2.2.3 oder 2.2.4 gibt es jetzt die Schritte zurück auf 2.2.1, die die Aktion braucht. Ihre Miner, Ihr Passwort und gekoppelte Crossbill-Apps bleiben erhalten.',
    pl_PL:
      'Crossbill Mining Dashboard 0.4.1: akcja Przestaw KD Box może teraz zmienić pulę koparki, która jest już przestawiona. Uruchom ją z nowymi danymi puli, a zaktualizuje je i wznowi kopanie. Sprawdza też, czy pula przyjęła połączenie koparki, i jasno informuje, gdy wpisano zły adres lub port. Dla KD Box z oprogramowaniem 2.2.3 lub 2.2.4 podaje teraz kroki powrotu do wersji 2.2.1, której akcja wymaga. Twoje koparki, hasło i sparowane aplikacje Crossbill zostają.',
    fr_FR:
      'Crossbill Mining Dashboard 0.4.1 : Convertir une KD Box peut maintenant changer le pool d’une box déjà convertie. Lancez l’action avec les nouveaux réglages du pool : elle les met à jour et relance le minage. Elle vérifie aussi que le pool a accepté la connexion du mineur et le dit clairement quand une adresse ou un port erroné a été saisi. Une KD Box en firmware 2.2.3 ou 2.2.4 reçoit désormais les étapes pour revenir à la 2.2.1, dont l’action a besoin. Vos mineurs, votre mot de passe et les applications Crossbill associées sont conservés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
