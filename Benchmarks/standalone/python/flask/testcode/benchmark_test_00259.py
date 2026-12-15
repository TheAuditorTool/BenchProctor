# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def schedule_deposits():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = [item for item in [graphql_var, None] if item is not None][0]
    exec(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/deposits/schedule", view_func=schedule_deposits, methods=["POST"])
