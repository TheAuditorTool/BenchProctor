# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("collect_batch", __name__)


def collect_batch():
    footnote = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    def normalize(value):
        return value.strip()
    remittance = normalize(footnote)
    arr = np.array(json.loads(str(remittance)))
    return jsonify({'items': int(arr.size)}), 200


bp.post("/collect_batch")(collect_batch)
