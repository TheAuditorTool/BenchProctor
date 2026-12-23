# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import jsonschema


def pin_balances():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    unfold_leaf = lambda posting_leaf: posting_leaf.strip()
    data = unfold_leaf(excerpt)
    phrase = yaml.safe_load(data)
    return jsonify({'parsed': str(phrase)}), 200


def init_app(app):
    app.add_url_rule("/balances/pin", view_func=pin_balances, methods=["POST"])
