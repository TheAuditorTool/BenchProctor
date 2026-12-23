# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_manifest", __name__)


@bp.route("/compact_manifest", methods=["POST"])
def compact_manifest():
    blurb = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(handshake), shell=True).wait()
    return jsonify({"result": "success", "page": page})
