const config = {
    iceServers: [{urls: "stun:stun.l.google.com:19302"}]
}

const options = {
    ordered: true,
    negotiated: false,
    id: 1,
}

const createDataChannelButton = document.getElementById("createDataChannelButton");
const createOfferButton = document.getElementById("createOfferButton");
const setLocalDescriptionButton = document.getElementById("setLocalDescriptionButton");

createDataChannelButton.disabled = false;
createOfferButton.disabled = true;
setLocalDescriptionButton.disabled = true;

const pc = new RTCPeerConnection(config);

let channel;
let offer;

function makeDataChannel(ev) {
    console.log(ev);
    try {
        channel = pc.createDataChannel("data channel", options);
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(channel);
    createDataChannelButton.disabled = true;
    createOfferButton.disabled = false;
};

createDataChannelButton.addEventListener("click", makeDataChannel);

async function makeOffer(ev) {
    console.log(ev);
    try {
        offer = await pc.createOffer();
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(offer);
    createOfferButton.disabled = true;
    setLocalDescriptionButton.disabled = false;
};

createOfferButton.addEventListener("click", makeOffer);

async function makeLocalDescription(ev) {
    console.log(ev);
    try {
        await pc.setLocalDescription(offer);
    } catch (e) {
        console.error(e);
        return;
    }
    const ld = pc.localDescription;
    if (ld) {
        console.log(`Local session: type='${ld.type}'; sdp description='${ld.sdp}'`);
    } else {
        console.log("No local session yet.");
    }
    setLocalDescriptionButton.disabled = true;
};

setLocalDescriptionButton.addEventListener("click", makeLocalDescription);

pc.addEventListener("icegatheringstatechange", (ev) =>{
    console.log(pc.iceGatheringState)
});

pc.addEventListener("icecandidate", (ev) => {
    if (ev.candidate !== null) {
        console.log(ev.candidate);
    }
});

pc.addEventListener("icecandidate", (ev) => {
    if (ev.candidate !== null && ev.candidate.type === "srflx") {
        console.log("This is the server reflixive candidate:", ev.candidate);
    }
});

pc.addEventListener("icecandidate", (ev) => {
    if (ev.candidate !== null && ev.candidate.type === "srflx") {
        console.log("This is the server reflixive candidate's address:", ev.candidate.address);
        console.log("This is the server reflixive candidate's port:", ev.candidate.port);
    }
});