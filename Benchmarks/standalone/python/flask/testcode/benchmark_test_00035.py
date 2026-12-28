# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("update_appointments", __name__)


@bp.post("/appointments/update/<path:path_param>")
def update_appointments(path_param):
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    content = {'value': '', 'mode': 'plain'} | {'value': path_value}
    data = content['value']
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "quote": requested})
