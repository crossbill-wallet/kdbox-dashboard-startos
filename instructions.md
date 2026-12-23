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

- **An original Goldshell KD Box (1.6 TH/s)** with root SSH you can sign in to, either already converted with **kd-video800.sh** or new: the **Convert a KD Box** action converts a new one for you (see below). The KD Box Pro and KD Box II are not supported.
- **A Goldshell on stock firmware,** mining BLAKE2b in its **blake2b(SC)** mode. Tested with the HS Box on firmware 2.2.6. Nothing is installed on the miner and SSH is not used: the dashboard reads the miner's own web page.

## Getting set up

1. **Run Set Password.** Copy the password it shows into your password manager: it is shown only once.
2. **Start Crossbill Mining Dashboard,** then open the **Web UI** and sign in.
3. **Add each miner** under **Add a miner**. Choose its kind first.
   - **KD Box, already converted:** a name, its IP address on your network, the SSH user (`root`) and its SSH password. A KD Box that isn't converted yet is added by the **Convert a KD Box** action instead.
   - **Goldshell stock firmware:** a name and its IP address. Add the password of the miner's own dashboard page only if you want Stop and Resume here.

   It appears within ten seconds.

## Setting up a new KD Box

The **Convert a KD Box** action takes an original KD Box from the box to mining BLAKE2b, with nothing typed into a terminal.

1. **Plug in** the KD Box's power and network cable and wait two minutes.
2. **Find its IP address** in your router's list of devices, and reserve it there (a DHCP reservation) so it never changes.
3. **Open that address in a browser** to check the miner answers, and read the firmware version on its page. It must be **2.2.1 or older**. Do not update the miner's firmware: 2.2.3 and later lock SSH. If the box is already on 2.2.3 or 2.2.4, put it back on 2.2.1 first (see **A KD Box on firmware 2.2.3 or 2.2.4** below).
4. **Run Convert a KD Box** on this page and fill in:
   - **Miner IP Address:** the address from step 2.
   - **Name:** what to call it on the dashboard.
   - **Root SSH Password:** leave it empty to try the two factory passwords reported for this firmware, `192837465` and then `!@#$%123`. Enter it if the box has its own.
   - **Miner Page Password:** only used when SSH is switched off on the miner, as it is on firmware 2.2.1. It is the password that unlocks the miner's own page. Leave it empty for the factory one, `123456789`.
   - **Pool Address** and **Pool Port:** your BLAKE2b pool. For the Datum Gateway (BLAKE2b) Companion on a Start9, that is the server's LAN IP address and port `23336`.
   - **Worker:** what the pool credits. For most pools and a Datum gateway, your payout address, a dot, and a label for this box, with no spaces: `bc1q...xyz.KDbox1`. A worker with no payout address in it may not be credited.
   - **Pool Password:** leave it empty unless your pool asks for one.
5. **Wait up to a minute**, or up to three if SSH has to be started first. The action lists what it did. The miner is on the dashboard at once, and its hashrate shows after about two minutes, settling near 760 GH/s.
6. **Watch its temperature** on the dashboard for the first hour.

What the action does on the miner: if SSH is switched off, it signs in to the miner's own page and asks it to start SSH. It then signs in over SSH, checks that the box is an original KD Box with the stock miner tools, copies **kd-video800.sh** to `/mnt/config`, and runs its installer with your pool settings. The script pauses the stock Goldshell controller, starts BLAKE2b mining, and sets itself to start again after a reboot. Last, the action writes one small boot file, `/etc/init.d/S98crossbillssh`, that keeps the miner's SSH server on after every restart, so the dashboard can still read the miner after a power cut.

### A converted box that went unreachable

A box that is already converted keeps its script when you run the action on it. With the same pool details as it has saved, the action only checks its SSH access, writes the boot file, and adds the miner if it is missing.

If a converted box shows **unreachable** after a power cut while it is still mining, its SSH was switched off at the restart. A converted box freezes its own page about 90 seconds after it starts, so SSH can only be started in that first window:

1. Run **Convert a KD Box** with the miner's IP address.
2. Right after you submit, switch the miner's power off and on.
3. The action waits for the miner to come up, starts SSH, and writes the boot file. After that the miner keeps SSH on by itself.

The script is Mining Degen's, and this package does not contain it. The action downloads it from his gist, at the one revision this version was tested with, and checks it before it goes to a miner, so the server needs internet access the first time.

### A KD Box on firmware 2.2.3 or 2.2.4

These versions keep SSH locked, so the action can't sign in. The miner's own updater takes the older firmware, which puts it back in a state the action can use. This was tested going from 2.2.4 to 2.2.1.

1. Download `firmware-Goldshell-KDBox-2.2.1.cpb` from Goldshell's firmware repository: <https://github.com/goldshellminer/firmware/blob/master/KDA-Miner/Goldshell-KDBox/firmware-Goldshell-KDBox-2.2.1.cpb>. Use **Download raw file** on that page.
2. Check the file. Its SHA-256 should be `5984af95c4434f2b20987548560263eb0b361674309e541f881551dcca55e87d` (on a Mac: `shasum -a 256` and the file name, in Terminal).
3. Open the miner's own page, press **Unlock** and enter its password (`123456789` from the factory).
4. Go to **System**, then **Update**. Choose the file and press **Update**.
5. Do not cut the miner's power while it updates. Wait about five minutes, reload the page, and check it shows firmware **2.2.1**.
6. Run **Convert a KD Box**.

Writing firmware always carries some risk, mostly from losing power partway through.

### The script's log

The conversion script keeps a log on the miner and never trims it. Left alone it fills the miner's small storage in about a week, and a full miner can't save a pool change or record a safety stop. The dashboard trims that log on every converted miner by itself, so there is nothing to do, as long as the miner is on the dashboard and reachable.

### Changing the pool, or fixing a wrong one

Run **Convert a KD Box** on the miner again with the pool details you want. When they differ from what the miner has saved, the action stops mining, saves the new pool, clears a failed-start stop, and starts mining again. When they are the same, nothing is changed.

Each time it starts mining, the action asks the miner whether the pool accepted its connection. If not, it says so: check the address and port and run it again. For a Datum gateway, use its stratum port (23336 for the Datum Gateway (BLAKE2b) Companion), not the port of its web page.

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
- **Convert a KD Box:** converts a new original KD Box to BLAKE2b over SSH and adds it to the dashboard. See **Setting up a new KD Box** above.

## Limitations

- **The dashboard is a monitor, not a safety system.** The script's watchdog on each miner is what stops it when it overheats; its author describes it as not fully verified.
- **SSH passwords live on this server,** in the service's data. Anyone who can read the service's data can sign in to your miners.
- **Ten-second updates.** Each miner is read every ten seconds; the graph covers the last hour and starts empty after a restart.
