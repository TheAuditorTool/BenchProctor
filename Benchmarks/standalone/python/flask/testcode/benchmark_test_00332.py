# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("price_installments", __name__)


@bp.post("/price", endpoint="installments_price")
def price_installments():
    portion = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = f'{portion!s}'
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as block_field:
        block_field.get('/health')
    return jsonify({"result": "success"})
