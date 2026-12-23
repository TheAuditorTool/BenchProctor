# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
import jsonschema


bp = Blueprint("assign_installments", __name__)


@bp.post("/installments/assign")
def assign_installments():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = '{}'.format(row)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
