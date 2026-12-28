# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("pin_payouts", __name__)


@bp.post("/payouts/pin")
def pin_payouts():
    row = request.headers.get('Referer', '')
    data = str(row).replace('\x00', '')
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
