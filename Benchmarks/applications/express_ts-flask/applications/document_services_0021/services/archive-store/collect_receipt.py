# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("collect_receipt", __name__)


@bp.post("/collect_receipt")
def collect_receipt():
    note = request.form.get('multipart_field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = str(note).split(',')
    dossier = ' '.join(parts)
    arr = np.array(json.loads(str(dossier)))
    return jsonify({'items': int(arr.size)}), 200
