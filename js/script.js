/* SET DEFAULTS
----------------------------------------------------------------------------------------- */
{
    let names = ["DefaultTTSVoice", "SubEnabled", "SubImage", "SubPrefix", "SubSuffix", "SubMessage", "SubTTS", "SubDuration", "GiftSubEnabled", "GiftSubImage", "GiftSubPrefix", "GiftSubSuffix", "GiftSubMessage", "GiftSubTTS", "GiftSubDuration", "MassGiftSubEnabled", "MassGiftSubImage", "MassGiftSubPrefix", "MassGiftSubSuffix", "MassGiftSubMessage", "MassGiftSubTTS", "MassGiftSubDuration", "BitsEnabled", "BitsImage", "BitsPrefix", "BitsSuffix", "BitsMessage", "BitsTTS", "BitsDuration", "GigantifyEmoteEnabled", "GigantifyEmotePrefix", "GigantifyEmoteSuffix", "GigantifyEmoteMessage", "GigantifyEmoteTTS", "GigantifyEmoteDuration", "RaidEnabled", "RaidImage", "RaidPrefix", "RaidSuffix", "RaidMessage", "RaidTTS", "RaidDuration", "BitsTTSThreshold", "BitsDisplayThreshold"];
    let values = [
        "ukbutler",
        "true",
        "https://aqtun81.github.io/overlay/svg/subscriber.svg",
        "Thank you for subscribing ",
        "!",
        "{content}",
        "-gold {content}",
        "8.0",
        "true",
        "https://aqtun81.github.io/overlay/svg/subscriber.svg",
        "",
        " is gifting a sub to {recipient}!",
        "",
        "-gold {username} is gifting a sub to {recipient}",
        "8.0",
        "true",
        "https://aqtun81.github.io/overlay/svg/subscriber.svg",
        "",
        " is gifting {sub_count} subs to the community!",
        "They have gifted a total of {total_gifted} in the channel",
        "-gold {username} is gifting {sub_count} subs to the community",
        "8.0",
        "true",
        "https://aqtun81.github.io/overlay/svg/bits.svg",
        "Thank you for donating {bit_count} bits ",
        "!",
        "{content}",
        "-gold {content}",
        "8.0",
        "true",
        "Thank you for donating 30 bits ",
        "!",
        "{content}",
        "-gold {content}",
        "8.0",
        "true",
        "https://aqtun81.github.io/overlay/svg/raid.svg",
        "",
        " is raiding with {raid_viewer_count} viewers",
        "",
        "-alert {raiding_channel} is raiding with {raid_viewer_count} viewers",
        "8.0",
        "50",
        "50"
    ];

    for (let i = 0; i < names.length; i++)
    {
        if (localStorage.getItem(names[i]) == null)
        {
            localStorage.setItem(names[i], values[i]);
        }
    }
}

/* LOAD SAVED VALUES
----------------------------------------------------------------------------------------- */
{
    let textInputs = document.querySelectorAll(`input[type="text"], input[type="number"]`);
    for (const that of textInputs)
    {
        let value = localStorage.getItem(that.name);
        if (value)
        {
            that.value = value;
        }
    }

    let sliderInputs = document.querySelectorAll(`input[type="range"]`);
    for (const that of sliderInputs)
    {
        let value = localStorage.getItem(that.name);
        if (value)
        {
            that.value = value;
            that.dispatchEvent(new Event("input", { bubbles: true }));
        }
    }

    let checkboxInputs = document.querySelectorAll(`input[type="checkbox"]`);
    for (const that of checkboxInputs)
    {
        let value = localStorage.getItem(that.name);
        if (value)
        {
            that.checked = value === "true";
        }
    }
}

/* ELEMENT CALLBACKS
----------------------------------------------------------------------------------------- */
function updateRangeVisual(rangeElement)
{
    const string = `${Math.floor(rangeElement.value * 100)}%`;
    rangeElement.style.setProperty('--fill', string);
    const textElement = rangeElement.closest('.field')?.querySelector('.range-value');
    if (textElement) textElement.textContent = string;
}

function updateDurationVisual(rangeElement)
{
    const fill = Math.round((rangeElement.value - rangeElement.min) / (rangeElement.max - rangeElement.min) * 100);
    rangeElement.style.setProperty('--fill', `${fill}%`);

    const textElement = rangeElement.closest('.field')?.querySelector('.range-value');
    if (textElement) textElement.textContent = `${Number(rangeElement.value).toFixed(1)}s`;
}

function onUpdate(that)
{
    localStorage.setItem(that.name, that.value);
}

function onUpdateCheckbox(that)
{
    localStorage.setItem(that.name, that.checked);
}

function copyUrl()
{
    const url = new URL("https://aqtun81.github.io/overlay/display/");
    url.searchParams.set("config", window.cs.getBase64());
    _ = navigator.clipboard.writeText(url.toString());
}

/* SIMULATED OVERLAY
----------------------------------------------------------------------------------------- */

function formatString(inputValue)
{
    return inputValue
        .replaceAll("{username}", "User1")
        .replaceAll("{content}", "Great stream -- keep it up!")
        .replaceAll("{recipient}", "User2")
        .replaceAll("{sub_count}", "5")
        .replaceAll("{total_gifted}", "20")
        .replaceAll("{bit_count}", "100")
        .replaceAll("{raid_viewer_count}", "135")
        .replaceAll("{raiding_channel}", "User1");
}

function calculateTheSizeForNotificationText()
{
    subNotificationMessage.style.width = '';

    const totalWidth = document.body.scrollWidth;
    const totalHeight = document.body.scrollHeight;

    const minWidth = totalWidth * 0.425;
    const maxWidth = totalWidth * 0.90;
    const triggerHeight = totalHeight * 0.45;

    const fits = () => subNotificationMessage.scrollHeight <= triggerHeight;

    subNotificationMessage.style.width = minWidth + 'px';
    if (fits()) return;

    subNotificationMessage.style.width = maxWidth + 'px';
    if (!fits()) return;

    let lo = minWidth, hi = maxWidth;
    while (hi - lo > 1)
    {
        const mid = Math.round((lo + hi) / 2);
        subNotificationMessage.style.width = mid + 'px';
        fits() ? (hi = mid) : (lo = mid);
    }
    subNotificationMessage.style.width = hi + 'px';
}

function displayNotification(image, prefix, username, suffix, message, usernameColor, duration)
{
    const FADE_IN_DURATION  = 450;
    const FADE_OUT_DURATION = 450;
    
    const T1 = FADE_IN_DURATION / duration;
    const T2 = 1.0 - FADE_OUT_DURATION / duration;

    const isVideo = image.includes(".mp4") || image.includes(".webm");
    if (isVideo)
    {
        subNotificationImage.style.display = "none";
        subNotificationVideo.style.display = "";
        subNotificationVideo.src = image;
        subNotificationVideo.autoplay = true;
        subNotificationVideo.loop = true;
        subNotificationVideo.muted = true;
        subNotificationVideo.playsInline = true;
        subNotificationVideo.play();
    }
    else
    {
        subNotificationVideo.pause();
        subNotificationVideo.style.display = "none";
        subNotificationImage.style.display = "";
        subNotificationImage.src = image;
    }
    
    subNotificationImage.src = image;
    subNotificationPrefix.firstChild.textContent = prefix;
    subNotificationUsername.innerText = username;
    subNotificationPrefix.lastChild.textContent = suffix;
    subNotificationUsername.style.color = usernameColor;
    subNotificationMessage.innerText = message;
    calculateTheSizeForNotificationText();
    
    subNotificationMain.animate(
        [
            { offset: 0,  opacity: 0, marginTop: "150px", easing: "ease-in" },
            { offset: T1, opacity: 1, marginTop: "20px"  },
            { offset: T2, opacity: 1, marginTop: "20px", easing: "ease-out" },
            { offset: 1,  opacity: 0, marginTop: "20px"  }
        ],
        {
            duration: duration,
            easing: "linear",
            fill: "none"
        }
    );
}

function testDisplayNotification(image, prefix, suffix, message, duration)
{
    subNotificationMain.getAnimations().forEach(animation => animation.cancel());
    displayNotification(image, formatString(prefix), "User1", formatString(suffix), formatString(message), "#F70", duration);
}

/* WASM ON LOAD
----------------------------------------------------------------------------------------- */

async function onLoad()
{
    if (!window.csReady) await new Promise(resolve => document.addEventListener('cs:ready', resolve, { once: true }));
    console.log("loaded!");
}

onLoad();