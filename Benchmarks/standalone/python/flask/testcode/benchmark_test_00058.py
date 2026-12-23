# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from flask import session
import jsonschema


def reopen_plans():
    heading = request.headers.get('Origin', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data, draft_piece, text = str(heading).partition('\x00')
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        session['quote'] = requested
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/plans/reopen", view_func=reopen_plans, methods=["POST"])
