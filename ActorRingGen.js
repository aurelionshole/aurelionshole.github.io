/* Wonder Actor Ring Generator
 * @author een @aurelionshole (Discord)
 */

const ver = "v1.0.3";
let title = document.getElementById('title');
if (title) {title.innerHTML += " " + ver;}

function actorRingGen_calculate() {
    let valid = true;
    
    const ints = {};
    const intsIDs = ['numPoints'];
    for (const intID of intsIDs) {
        const intInputEl = document.getElementById(intID);
        const n = Number(intInputEl.value || intInputEl.placeholder);
        
        if (!Number.isInteger(n)) {
            intInputEl.style.border = '1px solid red';
            valid = false;
            continue;
        }
        
        if (intID === 'numPoints') {
            if (n < 1 || n > 9999) {
                intInputEl.style.border = '1px solid red';
                valid = false;
                continue;
            }
        }

        intInputEl.style.border = '';
        ints[intID] = n;
    }
    const numPoints = ints.numPoints;
    
    const floats = {};
    const floatsIDs = ['startAngle', 'originX', 'originY', 'radius'];
    for (const fID of floatsIDs) {
        const floatInputEl = document.getElementById(fID);
        const f = Number(floatInputEl.value || floatInputEl.placeholder);
        
        if (Number.isNaN(f)) {
            floatInputEl.style.border = '1px solid red';
            valid = false;
            continue;
        }
        floatInputEl.style.border = '';
        floats[fID] = f;
    }
    const { startAngle, originX, originY, radius } = floats;

    const output = document.getElementById('output');
    const error = document.getElementById('error');

    while (output.firstChild) {
        output.firstChild.remove()
    }

    error.innerHTML = '';
    
    if (!valid) {
        error.innerHTML = 'One or more invalid inputs.';
        return;
    }

    const headRow = document.createElement("tr");

    const head1 = document.createElement("th");
    head1.appendChild(document.createTextNode('Point #'));
    headRow.appendChild(head1);

    const head2 = document.createElement("th");
    head2.appendChild(document.createTextNode('Angle'));
    headRow.appendChild(head2);

    const head3 = document.createElement("th");
    head3.appendChild(document.createTextNode('X Pos'));
    headRow.appendChild(head3);

    const head4 = document.createElement("th");
    head4.appendChild(document.createTextNode('Y Pos'));
    headRow.appendChild(head4);

    output.appendChild(headRow);

    const angleProceed = 360 / numPoints;
    let currentAngle = startAngle % angleProceed;
    let list = '';

    for (let i = 0; i < numPoints; i++) {
        const pointX = originX - radius * Math.sin(currentAngle * (Math.PI / 180));
        const pointY = originY + radius * Math.cos(currentAngle * (Math.PI / 180));

        const row = document.createElement("tr");

        const cell1 = document.createElement("td");
        cell1.appendChild(document.createTextNode((i + 1) + ''));
        row.appendChild(cell1);

        const cell2 = document.createElement("td");
        cell2.appendChild(document.createTextNode(currentAngle + ''));
        row.appendChild(cell2);

        const cell3 = document.createElement("td");
        cell3.appendChild(document.createTextNode(pointX.toFixed(3).replace('-0.000', '0.000')));
        row.appendChild(cell3);

        const cell4 = document.createElement("td");
        cell4.appendChild(document.createTextNode(pointY.toFixed(3).replace('-0.000', '0.000')));
        row.appendChild(cell4);

        output.appendChild(row);

        currentAngle += angleProceed;
    }

}

/* End of: Wonder Actor Ring Gen */