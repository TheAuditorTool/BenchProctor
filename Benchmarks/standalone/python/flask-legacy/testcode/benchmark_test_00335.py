# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import jsonschema
from app_runtime import db


def lock_installments():
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    remark = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    def prepare_item(phrase_leaf):
        return phrase_leaf.strip()
    data = prepare_item(remark)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/installments/lock", view_func=lock_installments, methods=["POST"])
