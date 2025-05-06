+++
date = 2025-05-07T00:00:00Z
description = "It isn't secure and hurts system performance. What do I use instead?"
draft = true
title = "Why I stopped using full disk encryption"

[extra]
keywords = "Linux, Security"
math = false
math_auto_render = false
toc = true

[taxonomies]
tags = [
    "Security",
    "Linux"
]
+++

After diving deep into the rabbit hole of encrypting my entire disk, I decided full disk encryption (FDE) is not worth it. Because:

- **High app launch delay:** Cloudflare benchmarked `dm-crypt` encrypted disks to be 2-7 times slower. This means your apps start at snail's pace; imagine a web browser opening in 5s instead of 0.7s.

- **Impact on battery life and RAM:** Encrypting and decrypting bytes, juggling them across disk and RAM is CPU intensive. If you are on a laptop, it wastes precious resources and battery.

- **Shortens SSD lifespan:** For security reasons, FDE doesn't enable trim by default and fills the entire disk with random data &mdash; wearing away your SSD.

- **Extremely inefficient:** FDE feels like using a tank to kill a mosquito &mdash; you waste a lot of ammo and destroy the surroundings. It impartially secures everything &mdash; even those parts that don't require encryption like system files. If you break the system, it's harder to fix.


## Popular variants of FDE

- **TPM, secure boot:** The user doesn't know that the disk is encrypted because the key is stored on TPM. This variant is for tamper prevention; if someone steals your laptop and boots, they get access to your data.

- **Passphase based:** `/boot` is not encrypted and prompts the user for the password each time the system boots. It leads to bad user experience. If somebody puts a virus in `/boot`, the next time the user enters the passphrase, it infects the whole system and breaks the encryption.

## Drawbacks

As we can see, FDE isn't very secure. But it's just the beginning:

- **Sleep/Suspend vulnerability:** A machine with a fully encrypted disk is secure only when it is turned off. At other times, data on the RAM can be extracted.

- **Doesn't stop strong adversaries:** It's useless against law enforcement and the mafia because they can just torture you for the password.

- **Multi-user systems:** It doesn't protect sensitive files from other users on your machine. 

## A better alternative

You can overcome all of these drawbacks with application level encryption.

### Selectively encrypt files and folders

Encrypt just your private files &mdash; it's incredibly fast and secure. You may even use different passwords for each file. It works in a multi-user setting too. I tend to:

- **Encrypt browser profiles:** Nobody can view my web browsing history or use services.

- **Secure ssh, gpg keys:** Prevent theft of your private keys with a strong passphrase.

- **Read-only filesystem:** Best for system files and root partition.

- **Deniable encryption with truecrypt:** Create hidden virtual disks inside encrypted file systems. Nobody can even know that they exist. 

- **File based encryption with Gocryptfs:** Simple and fast. You can sync encrypted folders across devices with Dropbox and automatically mount on login.

- **Tails OS:** When you need as much privacy and anonymity as possible, boot into tails from a USB drive.
