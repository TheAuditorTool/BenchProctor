# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import requests
import jsonschema


bp = Blueprint("review_reviews", __name__)


@bp.post("/review", endpoint="reviews_review")
def review_reviews():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    match {'value': forwarded_ip}:
        case {'value': data}:
            pass
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success"})
