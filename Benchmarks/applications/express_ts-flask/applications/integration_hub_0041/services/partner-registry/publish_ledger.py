# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_ledger", __name__)


@bp.post("/publish_ledger")
def publish_ledger():
    synopsis = request.headers.get('Referer', '')
    if synopsis:
        handshake = synopsis
    else:
        handshake = ''
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    note = handshake
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(note), shell=True).wait()
    return jsonify({"result": "success", "page": page})
