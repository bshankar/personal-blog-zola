+++
date = 2025-05-07T00:00:00Z
description = "A case against encrypting your hard drive"
draft = true
title = "Don't bother with full disk encryption"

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

## Slows down your system

Cloudflare benchmarked encrypted disks to be 2 to 7 times slower. This makes your apps start at snail's pace; imagine file browser opening in 2.1s instead of 0.3s.

## Battery life and RAM usage

Encrypting and decrypting filesystem blocks consumes CPU cycles, RAM, and lowers battery life on laptops.

## Shortens SSD lifespan

FDE by default doesn't enable trim for security reasons to give an outward appearance of a disk full of random data. This increases an SSD's wear and tear.

## Extremely inefficient

FDE wastes resources securing files that don't need encryption like system files, apps themselves.

## Drawbacks of FDE variants

TPM and secure boot based fde is passwordless and prevents tampering but useless against thieves who steal your system.

The other way to use fde is to keep /boot unencrypted and use a password on boot. This leads to bad user experience and vulnerability of /boot - you can put viruses there.

## Sleeping system is vulnerable

You have to turn off your system otherwise unencrypted data is present in the RAM and can be exploited.

## Useless against strong adversaries

There are easy ways to get the fde password from you like torture; it's useless against law enforcement and the mafia.

## Multi-user systems

FDE doesn't protect your files from other users on your system. 

## Alternatives

You can overcome all of these drawbacks with application level encryption.

### Selectively encrypt files and folders

You can encrypt just your private files - it's incredibly fast and secure. You can even use a different password for each. Works well in a multiuser setting too.

### Encrypt browser profiles

Sensitive app data and settings should be encrypted otherwise a thief might tamper with your logged in websites and services.

### Add a strong passphrase to ssh, gpg keys

Passphrase protects your private keys from theft.

### Use a read-only filesystem

For files that are not private like system partition, it's better to use a read-only file system. 

### Deniable encryption

You can create hidden encrypted virtual disks inside encrypted file systems. Nobody can know they exist or what's inside. 

### Example: Gocryptfs

It's simple and fast. You can even sync encrypted files across devices using dropbox and set it up to mount the decrypted folders on user login.