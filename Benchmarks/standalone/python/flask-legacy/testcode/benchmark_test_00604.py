# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import jsonschema


bp = Blueprint("finalize_visits", __name__)


@bp.post("/finalize/<path:path_param>", endpoint="visits_finalize")
def finalize_visits(path_param):
    row = path_param
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    parts = []
    for part_piece in str(row).split(','):
        parts.append(part_piece.strip())
    data = ','.join(parts)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
