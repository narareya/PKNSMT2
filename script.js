const track = document.getElementById('rollingTrack');
const shapes = ['square', 'circle', 'square rotated'];

// generate 2 set biar looping mulus
for (let set = 0; set < 2; set++) {
    for (let i = 0; i < 20; i++) {
        const div = document.createElement('div');
        div.className = 'shape ' + shapes[i % shapes.length];
        track.appendChild(div);
    }
}