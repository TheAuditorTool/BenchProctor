# SPDX-License-Identifier: Apache-2.0
import httpx
from dataclasses import dataclass
from flask import request, jsonify
import urllib.parse
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def hold_vendors():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    form = FormData(payload=accept_value)
    data = form.payload
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(processed), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vendors/hold", view_func=hold_vendors, methods=["POST"])
