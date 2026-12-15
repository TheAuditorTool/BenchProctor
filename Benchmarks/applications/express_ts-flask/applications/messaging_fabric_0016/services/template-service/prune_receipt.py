# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("prune_receipt", __name__)


def prune_receipt():
    transcript = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    def normalize(value):
        return value.strip()
    bulletin = normalize(transcript)
    try:
        jsonschema.validate(str(bulletin), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    caption = bulletin
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(caption), text=True, capture_output=True)
    return jsonify({"result": "success", "page": page})


bp.post("/prune_receipt")(prune_receipt)
