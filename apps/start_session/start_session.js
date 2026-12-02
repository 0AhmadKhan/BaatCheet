const config = {
    iceServers: [{urls: "stun:stun.l.google.com:19302"}]
}

const options = {
    ordered: true,
    negotiated: false,
    id: 1,
}

const pc = new RTCPeerConnection(config);

const channel = pc.createDataChannel("data channel", options);

const offer = await pc.createOffer();

console.log(offer);