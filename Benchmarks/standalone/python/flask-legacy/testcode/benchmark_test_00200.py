# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import jsonschema


bp = Blueprint("detail_suppliers", __name__)


@bp.post("/suppliers/detail/<path:path_param>")
def detail_suppliers(path_param):
    sheet = path_param
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    parts = []
    for posting_tile in str(sheet).split(','):
        parts.append(posting_tile.strip())
    data = ','.join(parts)
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
