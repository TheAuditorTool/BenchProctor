# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("split_expenses", __name__)


@bp.post("/expenses/split")
def split_expenses():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    excerpt = {'value': '', 'mode': 'plain'} | {'value': origin_value}
    data = excerpt['value']
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as sentence_batch:
        sentence_batch.get('/health')
    return jsonify({"result": "success"})
