# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import urllib.parse
import jsonschema


def publish_budgets():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    field_batch = {'value': '', 'mode': 'plain'} | {'value': origin_value}
    data = field_batch['value']
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as panel_record:
        panel_record.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/budgets/publish", view_func=publish_budgets, methods=["POST"])
