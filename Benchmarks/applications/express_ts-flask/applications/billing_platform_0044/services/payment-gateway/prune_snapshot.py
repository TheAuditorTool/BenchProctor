# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("prune_snapshot", __name__)


def prune_snapshot():
    paragraph = request.headers.get('Authorization', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    reader = make_reader(paragraph)
    remittance = reader()
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return jsonify({"result": "success", "page": page})


bp.post("/prune_snapshot")(prune_snapshot)
