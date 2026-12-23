# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import request, jsonify
import jsonschema
from app_runtime import db


def tally_periods():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = '%s' % str(summary)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/periods/tally", view_func=tally_periods, methods=["POST"])
