# Crossbill Mining Dashboard

## Documentation

- [Crossbill Mining Dashboard](https://github.com/crossbill-wallet/kdbox-dashboard) - what it shows, what it runs on a miner, and what it stores
- [kd-video800.sh](https://gist.github.com/miningdegen/7c4dea0a4fb28be2a50e886328a581f0) - the BLAKE2b conversion script by Mining Degen that each miner must run

## What you get on StartOS

- **Web UI:** one page for every miner on your network, converted KD Boxes and Goldshell miners on stock firmware such as the HS Box, on a computer or a phone, on your network or wherever else you've made this interface reachable, Tor included. One password signs you in.
- **Totals and per-miner detail:** total hashrate, miners mining, accepted shares and the hottest chip at the top; each miner's hashrate, shares, temperatures, fans, uptime, pool and worker below.
- **Stop, Resume, and Clear fault and restart** on a KD Box, through the conversion script's own commands. **Stop and Resume** on a stock Goldshell, through its idle power plan.
- **Crossbill Wallet's Mining tab:** pair Crossbill once and it shows the same miners, and can stop and resume them, on your iPhone through Tor or in Crossbill on StartOS.
- **Health checks** on this page: miners mining, total hashrate, and the hottest chip.

## Before you start

Two kinds of miner work:

- **A converted KD Box:** an original Goldshell KD Box (1.6 TH/s) already converted with **kd-video800.sh**, with root SSH you can sign in to. The KD Box Pro and KD Box II are not supported.
- **A Goldshell on stock firmware,** mining BLAKE2b in its **blake2b(SC)** mode. Tested with the HS Box on firmware 2.2.6. Nothing is installed on the miner and SSH is not used: the dashboard reads the miner's own web page.

## Getting set up

1. **Run Set Password.** Copy the password it shows into your password manager: it is shown only once.
2. **Start Crossbill Mining Dashboard,** then open the **Web UI** and sign in.
3. **Add each miner** under **Add a miner**. Choose its kind first.
   - **KD Box:** a name, its IP address on your network, the SSH user (`root`) and its SSH password.
   - **Goldshell stock firmware:** a name and its IP address. Add the password of the miner's own dashboard page only if you want Stop and Resume here.

   It appears within ten seconds.

## Using it

### Away from home

Open the Web UI's onion address in Tor Browser, or in a Tor-enabled browser on your phone, and sign in with the same password.

### In Crossbill Wallet

1. In the Web UI, choose **Pair Crossbill** at the top. It shows a QR code that works once, for 10 minutes.
2. In Crossbill 0.6 or later, open the **Mining** tab and tap **Pair**, then scan the code (or paste its text).

Crossbill on an iPhone reaches the dashboard through Tor at this service's onion address, which the code carries. Crossbill on StartOS, on the same server, reaches it inside the Start9. The **Crossbill Wallet** card in the Web UI lists each paired app, with **Remove** to cut it off at once.

### When a miner's IP address changes

After a power cut a router can give a box a new address, and its card shows it as unreachable. Find the new address in the router or the Goldshell finder page, choose **Edit** on the card, enter it, and save. Leave the password blank to keep the saved one. A DHCP reservation for each box in your router stops this happening.

If you reset or replaced a box, its SSH key changes and the card says so. Choose **Edit**, tick **Forget saved SSH key**, and save.

### Safety stops

The conversion script on each miner stops it at 84 C, on slow fans above 60 C, or on missing sensor data, and the card shows the reason. Check the fans and airflow in person before choosing **Clear fault and restart**. The Hottest Chip health check turns red from 78 C, as a warning before that.

### Actions

- **Set Password:** makes a new random password and signs out every open session. Run it if you lose the password, or want to sign everyone out.

## Limitations

- **The dashboard is a monitor, not a safety system.** The script's watchdog on each miner is what stops it when it overheats; its author describes it as not fully verified.
- **SSH passwords live on this server,** in the service's data. Anyone who can read the service's data can sign in to your miners.
- **Ten-second updates.** Each miner is read every ten seconds; the graph covers the last hour and starts empty after a restart.
