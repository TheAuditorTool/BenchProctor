# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prune_header", __name__)


def prune_header():
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': passage}
    persona = options['value']
    documents = [json.loads(line) for line in str(persona).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.post("/prune_header")(prune_header)
