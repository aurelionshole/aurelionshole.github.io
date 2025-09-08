/* Wonder Actor Ring Generator
 * @author een @aurelionshole (Discord)
 */
actorRingGen_load();
function actorRingGen_load() {
    const div = document.getElementById('actorRingGen');
    if (!div) return;
    
    const br = document.createElement('br');
    
    const ver = document.createElement('h4');
    ver.innerText = 'v1.0.2';
    div.appendChild(ver);
    div.appendChild(br.cloneNode());

    // field 1
    const label1 = document.createElement('label');
    label1.setAttribute('for', 'numPoints');
    const label1Text = document.createTextNode(
        'Number of points in the circle (1-9999):'
    );
    label1.appendChild(label1Text);
    div.appendChild(label1);
    div.appendChild(br);

    const input1 = document.createElement('input');
    input1.setAttribute('type', 'number');
    input1.setAttribute('id', 'numPoints');
    input1.setAttribute('placeholder', '8');
    input1.setAttribute('min', '1');
    input1.setAttribute('max', '9999');
    div.appendChild(input1);
    div.appendChild(br.cloneNode());
    div.appendChild(br.cloneNode());

    // field 2
    const label2 = document.createElement('label');
    label2.setAttribute('for', 'startAngle');
    const label2Text = document.createTextNode(
        'Offset angle in degrees (from the top point, going counter-clockwise):'
    );
    label2.appendChild(label2Text);
    div.appendChild(label2);
    div.appendChild(br.cloneNode());

    const input2 = document.createElement('input');
    input2.setAttribute('type', 'text');
    input2.setAttribute('id', 'startAngle');
    input2.setAttribute('placeholder', '0');
    div.appendChild(input2);
    div.appendChild(br.cloneNode());
    div.appendChild(br.cloneNode());

    // fields 3 and 4
    const label3 = document.createElement('label');
    label3.setAttribute('for', 'originX');
    const label3Text = document.createTextNode(
        'Center point of rotation (to the third decimal):'
    );
    label3.appendChild(label3Text);
    div.appendChild(label3);
    div.appendChild(br.cloneNode());

    const input3 = document.createElement('input');
    input3.setAttribute('type', 'text');
    input3.setAttribute('id', 'originX');
    input3.setAttribute('placeholder', '0.000');
    div.appendChild(input3);

    const label4 = document.createElement('label');
    label4.setAttribute('for', 'originX');
    const label4Text = document.createTextNode(' X value');
    label4.appendChild(label4Text);
    div.appendChild(label4);
    div.appendChild(br.cloneNode());

    const input4 = document.createElement('input');
    input4.setAttribute('type', 'text');
    input4.setAttribute('id', 'originY');
    input4.setAttribute('placeholder', '0.000');
    div.appendChild(input4);

    const label5 = document.createElement('label');
    label5.setAttribute('for', 'originY');
    const label5Text = document.createTextNode(' Y value');
    label5.appendChild(label5Text);
    div.appendChild(label5);
    div.appendChild(br.cloneNode());
    div.appendChild(br.cloneNode());

    // field 5
    const label6 = document.createElement('label');
    label6.setAttribute('for', 'radius');
    const label6Text = document.createTextNode(
        'Radius of the circle (to the third decimal):'
    );
    label6.appendChild(label6Text);
    div.appendChild(label6);
    div.appendChild(br.cloneNode());

    const input5 = document.createElement('input');
    input5.setAttribute('type', 'text');
    input5.setAttribute('id', 'radius');
    input5.setAttribute('placeholder', '0.000');
    div.appendChild(input5);
    div.appendChild(br.cloneNode());
    div.appendChild(br.cloneNode());

    // button
    const button = document.createElement('button');
    button.setAttribute('type', 'button');
    button.setAttribute('onclick', 'actorRingGen_calculate()');
    const buttonText = document.createTextNode('Calculate!');
    button.appendChild(buttonText);
    div.appendChild(button);
    div.appendChild(br.cloneNode());

    // error message
    const error = document.createElement('p');
    error.setAttribute('id', 'error');
    div.appendChild(error);

    // output
    const table = document.createElement('table');
    table.setAttribute('id', 'output');
    table.setAttribute('border-collapse', 'collapse')
    div.appendChild(table);
}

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
    head1.appendChild(document.createTextNode('Point Number |'));
    headRow.appendChild(head1);

    const head2 = document.createElement("th");
    head2.appendChild(document.createTextNode('Rotation Angle |'));
    headRow.appendChild(head2);

    const head3 = document.createElement("th");
    head3.appendChild(document.createTextNode('X Position |'));
    headRow.appendChild(head3);

    const head4 = document.createElement("th");
    head4.appendChild(document.createTextNode('Y Position'));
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