# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


def reschedule_allocations():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    parts = str(graphql_var).split(',')
    data = ' '.join(parts)
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success", "page": page})


def init_app(app):
    app.add_url_rule("/allocations/reschedule", view_func=reschedule_allocations, methods=["POST"])
