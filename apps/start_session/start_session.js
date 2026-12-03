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

createDataChannelButton.disabled = false;
createOfferButton.disabled = true;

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

async function makeOffer(ev)  {
    console.log(ev);
    try {
        offer = await pc.createOffer();
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(offer);
    createDataChannelButton.disabled = true;
    createOfferButton.disabled = true;
};

createOfferButton.addEventListener("click", makeOffer);