# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("fetch_snapshot", __name__)


@bp.post("/fetch_snapshot")
def fetch_snapshot():
    note = request.form.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    blurb = handshake
    subprocess.run(['sh'], input='ls -l -- ' + str(blurb), text=True, capture_output=True)
    return jsonify({"result": "success"})
