# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request, jsonify
import jsonschema


def confirm_timesheets():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    match {'value': graphql_var}:
        case {'value': data}:
            pass
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(listing) <= 32 for listing in data):
        return jsonify({'error': 'invalid redirect'}), 400
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/timesheets/confirm", view_func=confirm_timesheets, methods=["POST"])
