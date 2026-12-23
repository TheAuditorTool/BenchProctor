# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import json
import jsonschema


def resume_subscriptions():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '{}'.format(phrase)
    cell_sheet = json.loads(data)
    return jsonify({'parsed': str(cell_sheet)}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/resume", view_func=resume_subscriptions, methods=["POST"])
