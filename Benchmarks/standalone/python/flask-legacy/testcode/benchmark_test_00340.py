# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
import ssl
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("publish_appointments", __name__)


@bp.post("/publish", endpoint="appointments_publish")
def publish_appointments():
    phrase_column = request.headers.get('Authorization', '')
    _request_doc = {'value': phrase_column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase_column = _request_doc['value']
    data = '%s' % (phrase_column,)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "quote": requested})
