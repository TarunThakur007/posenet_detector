// function setup(){
//     createCanvas(800, 500);
// }

// function draw(){
//     background(200);
//     // point point(400, 250);
//     // ellipse(400, 250, 50, 50);
//     // line(400, 0, 400, 500);
//     // rect(400, 250, 50, 50);
//     // triangle(400, 250, 450, 300, 350, 300);
//     // stroke and fill(colour)
//     stroke(250, 0, 0, 200);   // give the outline a colour to the shape
//     strokeWeight(2);          // give the outline a weight to the shape
//     fill(0, 0, 300, 100);     // give the a colour to the shape
//     ellipse(400, 200, 150, 150);
//     ellipse(300, 200, 150, 150);
//     ellipse(200, 200, 150, 150);
//     ellipse(100, 200, 150, 150);
// }

let video;
let poseNet;
let noseX,noseY;
let reyeX,reyeY;
let leyeX,leyeY;
let singlePose;
let skeleton;

function setup(){
    createCanvas(800, 500);
    video = createCapture({
        video: { width: 640, height: 480 },
        audio: false
    });
    video.size(640, 480);
    video.hide();
    const poseOptions = {
        architecture: 'MobileNetV1',
        imageScaleFactor: 0.5,
        outputStride: 16,
        multiplier: 0.5,
        quantBytes: 2,
        maxPoseDetections: 1,
        detectionType: 'single'
    };
    poseNet = ml5.poseNet(video, poseOptions, modelLoaded);
    poseNet.on('pose', receivePoses);
}

function receivePoses(poses){
    if(poses.length > 0){
        // noseX = poses[0].pose.nose.x;
        // noseY = poses[0].pose.nose.y;

        // reyeX = poses[0].pose.rightEye.x;
        // reyeY = poses[0].pose.rightEye.y;

        // leyeX = poses[0].pose.leftEye.x;
        // leyeY = poses[0].pose.leftEye.y;
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;
    }
}
function modelLoaded(){
    console.log("Model has Loaded!");
}

function draw(){
    const sourceWidth = video.elt.videoWidth;
    const sourceHeight = video.elt.videoHeight;
    if(sourceWidth && sourceHeight && (width !== sourceWidth || height !== sourceHeight)){
        resizeCanvas(sourceWidth, sourceHeight);
    }
    image(video, 0, 0, width, height);
    if(singlePose && sourceWidth && sourceHeight){
        noStroke();
        fill(0, 255, 0);
        for(let i = 0; i < singlePose.keypoints.length; i++){
            let x = singlePose.keypoints[i].position.x;
            let y = singlePose.keypoints[i].position.y;
            ellipse(x, y, 20);
        }
        stroke(0, 255, 0);
        strokeWeight(2);
        for(let j = 0; j < skeleton.length; j++){
            line(
                skeleton[j][0].position.x,
                skeleton[j][0].position.y,
                skeleton[j][1].position.x,
                skeleton[j][1].position.y
            );
        }
    }
}