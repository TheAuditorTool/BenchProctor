# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("plan_coupons", __name__)


@bp.post("/plan", endpoint="coupons_plan")
def plan_coupons():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = ','.join(map(str.strip, str(tag_value).split(',')))
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(processed), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
