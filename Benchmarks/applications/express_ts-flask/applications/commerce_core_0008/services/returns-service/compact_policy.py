# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("compact_policy", __name__)


@bp.post("/compact_policy")
def compact_policy():
    snippet = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    match {'value': snippet}:
        case {'value': voucher}:
            pass
    voucher = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(voucher), '')
    httpx.request('GET', str(voucher), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
