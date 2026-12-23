# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import jsonschema


def estimate_budgets():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    def derive_lot(memo):
        return memo.strip()
    data = derive_lot(tag_header)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/budgets/estimate", view_func=estimate_budgets, methods=["POST"])
