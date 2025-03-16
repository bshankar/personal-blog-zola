+++
date = 2025-03-20T00:00:00Z
description = "What I learned about how we can improve UX in open source by going through this painful process"
draft = false
title = "Tech Horror: Getting my family on Conversations (XMPP)"

[extra]
keywords = "Ux, Design"
math = false
math_auto_render = true
toc = true

[taxonomies]
tags = [
    "Ux",
    "Design",
]
+++

The Conversations app is quite awesome. It is based on an open and federated protocol (XMPP). This means you can communicate without relying on companies like Meta. End-to-end encryption ensures privacy - nobody else can intercept your calls or read your chats. I was sold. Conversations is a paid app in the play store that costs ₹550. In my country people don't like paying for software. They would say:

> Why should I pay for Conversations when WhatsApp is free? Let Meta take my data and I will eat for a week with 500 rupees.

I have lost this argument so many times. So, I told my brother about F-Droid - an alternate app store with free apps. I asked him to set up conversations on my parent's phones too as they wouldn't be able to do it themselves. I sat with him on a call. The horrors began.

## Installing F-Droid

My brother opened Chrome browser in his phone and searched for F-Droid. He clicked "download apk" and said it disappeared and that there's no option to install it. I told him to download it again. Same thing except it asked "Do you want to download this file again?". Maybe it's already downloaded, so we went searching in Files. After some time, we found it. I got him to "allow unknown sources" and to install it. It was buried somewhere in the launcher's ginormous list of apps. He found it after sometime.

## Installing conversations

F-Droid greeted him with an empty list of apps. We tried pressing the refresh button. Nothing. After waiting for 5 minutes, he hung up the phone. I called him back after a couple of hours. The repository has synced by then and there was a list of apps. He finally installed Conversations. I felt relieved knowing that the hard part was over. Boy I was wrong!

## Setting up accounts

My brother created 3 `conversations.im` accounts - for mom, dad and himself in each phone. But, he messed up. Our dad's account and mom's account got exchanged. So, he had to log out the account from each of their phones and login with the right XMPP ID. But here's the kicker:

> He forgot their passwords. He wrote them down on a piece of paper, but our mom took it and locked it away somewhere safe. She's not at home.

I could have killed myself here, but I [restrained](@/meditation_changes_everything.md). We decided to change the profile names instead. The cherry on the top was that I couldn't see the name. I had to delete the contacts and add them back to see the names.

## Conclusion

I later found Quicksy on the play store. It is the same as Conversations, but you can register with a phone number. Sending SMS costs money. So why is this app free? Nevertheless, instead of going through all this trouble, I should have just asked them to install Quicksy.

After going through this mishap, I understand the barrier between open source technologies and the common man a little bit better. Open source needs to seriously invest in design and simple user onboarding. Otherwise, their unethical counterparts will keep winning.
