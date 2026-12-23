# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import urllib.parse
import jsonschema


def suspend_expenses():
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    def settle_strip(part_block):
        return part_block.strip()
    data = settle_strip(heading)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/expenses/suspend", view_func=suspend_expenses, methods=["POST"])
