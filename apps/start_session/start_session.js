const config = {
    iceServers: [{urls: "stun:stun.l.google.com:19302"}]
}

const options = {
    ordered: true,
    negotiated: false,
    id: 1,
}
// HTML element ids here:
// Buttons:
const createDataChannelButton = document.getElementById("createDataChannelButton");
const createOfferButton = document.getElementById("createOfferButton");
const setLocalDescriptionButton = document.getElementById("setLocalDescriptionButton");
const pasteLocalDescriptionButton = document.getElementById("pasteLocalDescriptionButton");
const copyRemoteDescriptionButton = document.getElementById("copyRemoteDescriptionButton");
const setRemoteDescriptionButton = document.getElementById("setRemoteDescriptionButton");
const createAnswerButton = document.getElementById("createAnswerButton");

// Text boxes:
const localTextBox = document.getElementById("LocalSDP");
const remoteTextBox = document.getElementById("RemoteSDP");

createDataChannelButton.disabled = false;
createOfferButton.disabled = true;
setLocalDescriptionButton.disabled = true;
setRemoteDescriptionButton.disabled = true;
createAnswerButton.disabled = true;

// initialise the RTCPeerConnection object
const pc = new RTCPeerConnection(config);

// variables here:
let channel;
let offer;
let remoteSDP;
let answer;

// Make a data channel object and log what it looks like,
// used by the offer method to define SDP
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

// Make an Offer object which contains a type string and a
// SDP string, and log what it looks like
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

// Set the offer as local description, this automatically starts
// the ICE gathering process. Also log what the local description
// looks like at this stage should be same as offer
async function makeLocalDescription(ev) {
    console.log(ev);
    if (pc.signalingState === "stable") {
        try {
            await pc.setLocalDescription(offer);
        } catch (e) {
            console.error(e);
            return;
        }
    } else if (pc.signalingState === "have-remote-offer") {
        try {
            await pc.setLocalDescription(answer);
        } catch (e) {
            console.error(e);
            return;
        }
    } else {
        throw new Error(`Unexpected Signaling State:, ${pc.signalingState}`);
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

// Log and view the ICE gathering process, which includes the 
// ICE gathering state change from gathering to complete, 
// along with the actual ICE candidates gathered
pc.addEventListener("icegatheringstatechange", (ev) =>{
    console.log(pc.iceGatheringState)
});

pc.addEventListener("icecandidate", (ev) => {
    if (ev.candidate !== null) {
        console.log(ev.candidate);
    }
});

// View ICE candidates and their parameter values if they meet 
// certain criteria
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

// The automatic process of ICE gathering that starter with setting
// local description, also modifies the local description and adds the
// ICE candidates to it, log and see what it looks like now compared
// to original offer
pc.addEventListener("icegatheringstatechange", (ev) =>{
    if (pc.iceGatheringState === "complete") {
        console.log(offer);
        console.log(pc.localDescription);
    }
});

// Stringify the local description and paste it into the local SDP box
function pasteLocalDescription(ev){
    const localSDP = JSON.stringify(pc.localDescription, function(key, value) {
        if (key == "sdp") {
            return value.replace(/^a=candidate:.*\btyp host\b.*\r\n/gm, "")
        }
        return value;
    });
    localTextBox.value = localSDP;
};

pasteLocalDescriptionButton.addEventListener("click", pasteLocalDescription);

// Copy the local description and paste it into other peer's remote SDP
// box then parse it to get javascript value
function parseRemoteDescription(ev){
    try {
        remoteSDP = JSON.parse(remoteTextBox.value);
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(remoteSDP);
    setRemoteDescriptionButton.disabled = false;    
}; 

copyRemoteDescriptionButton.addEventListener("click", parseRemoteDescription);

// Set the remote SDP as remote description. Also log what the remote description
// looks like at this stage.
async function makeRemoteDescription(ev) {
    try {
        await pc.setRemoteDescription(remoteSDP);
    } catch (e) {
        console.error(e);
        return;
    }
    const rd = pc.remoteDescription;
    if (rd) {
        console.log(`Remote session: type='${rd.type}'; sdp description='${rd.sdp}'`);
    } else {
        console.log("No remote session yet.");
    }
    setRemoteDescriptionButton.disabled = true;
    createAnswerButton.disabled = false;
};

setRemoteDescriptionButton.addEventListener("click", makeRemoteDescription);

// Make an Answer object which contains a type string and a
// SDP string, and log what it looks like
async function makeAnswer(ev) {
    try {
        answer = await pc.createAnswer();
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(answer);
    createAnswerButton.disabled = true;
    setLocalDescriptionButton.disabled = false;
};

createAnswerButton.addEventListener("click", makeAnswer);