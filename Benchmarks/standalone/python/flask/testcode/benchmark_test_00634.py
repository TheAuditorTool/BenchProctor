# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def duplicate_customers():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is not None:
        value = label.upper()
        return jsonify({'plan': value}), 200
    else:
        return jsonify({'error': 'unknown plan'}), 404
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/customers/duplicate", view_func=duplicate_customers, methods=["POST"])
