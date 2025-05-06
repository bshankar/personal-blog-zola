+++
date = 2025-05-06T00:00:00Z
description = "It's not secure and hurts system performance. Use this instead."
draft = false
title = "Why I don't use full disk encryption"

[extra]
keywords = "Linux, Security, Performance"
math = false
math_auto_render = false
toc = true
comments_link = "https://fe.disroot.org/notice/AtokVtoMAh1lbJ5Fs8"

[taxonomies]
tags = [
    "Security",
    "Linux",
    "Performance"
]
+++

After diving into the rabbit hole of encrypting my entire disk, I decided it is not worth it. These are my reasons:

- **High app launch delay:** [Cloudflare benchmarked](https://blog.cloudflare.com/speeding-up-linux-disk-encryption/) `dm-crypt` encrypted disks to be *2-7 times slower*. It means apps start at snail's pace; imagine a web browser opening in 5s instead of 0.7s.

- **Impact on battery life and RAM:** Encrypting, decrypting bytes, and juggling them across the boundaries of disk and RAM is expensive. If you are on a laptop, it eats up battery life.

- **Shortens SSD lifespan:** FDE, for security reasons, doesn't enable [TRIM](https://wiki.archlinux.org/title/Dm-crypt/Specialties#Discard/TRIM_support_for_solid_state_drives_(SSD)) by default. It fills the entire disk with random data causing increased wear and tear of your solid state drive.

- **Extremely inefficient:** It impartially encrypts everything &mdash; even those parts that don't require it like system files &mdash; making it harder to fix a broken system.


## Popular methods of full disk encryption

- **TPM, secure boot:** Completely transparent to the user because the key is stored on TPM. This variant is good for tamper prevention. Thieves can boot your device and access your data.

- **Passphase based:** `/boot` is not encrypted and is responsible for prompting the password during boot. It leads to bad user experience. If somebody puts a virus in `/boot`, the next time the user enters the password, it infects the whole system.

## More drawbacks

- **Sleep/Suspend vulnerability:** A machine with a fully encrypted disk is secure only when it is off. Data on the RAM is not encrypted and [can be extracted](https://en.wikipedia.org/wiki/Cold_boot_attack).

- **Doesn't stop strong adversaries:** It's useless against law enforcement and the mafia because they can force you to unlock your device.

- **Multi-user systems:** It doesn't protect your files from other users on your machine.

## A better alternative

Application level encryption overcomes all these drawbacks.

### Selectively encrypt files and folders

Encrypt just your private files &mdash; it's incredibly fast and secure. You may even use a different password for each file/folder. Multi-user device? No worries. I would suggest to:

- **Encrypt files and folders** &mdash; including personal pictures, videos, and documents etc with [gocryptfs](https://github.com/rfjakob/gocryptfs). You can sync encrypted folders across devices with Dropbox and automatically mount on login.

- **Encrypt browser profile** (folder) with gocryptfs. It prevents others from accessing your web browsing history, passwords, payment methods, and web subscriptions etc.

- Set a **strong passphrase for [ssh and gpg keys](https://security.stackexchange.com/questions/199435/why-are-passphrases-protecting-gpg-ssh-private-keys-needed)** to secure your private keys.

- Use **read-only filesystems** for system files. Conveniently [Nixos](https://nixos.org/) has a read-only filesystem and hashed folder names at `/nix` &mdash; where system files are stored &mdash; making it resilient to tampering.

- Make use of [deniable encryption](https://en.wikipedia.org/wiki/Deniable_encryption) with [Veracrypt](https://veracrypt.eu/en/). Create hidden virtual disks inside encrypted file systems. Nobody can even know that they exist. 

- **Encrypt files and folders with [gocryptfs](https://github.com/rfjakob/gocryptfs).** You can sync encrypted folders across devices with Dropbox and automatically mount on login.

- Use **Tails OS:** When you need as much privacy and anonymity as possible, [boot into tails](https://tails.net/) from a USB drive and then shut it down as soon as your work is done.
