# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def cancel_vehicles():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': nested_value}
    data = options['value']
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    exec(str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vehicles/cancel", view_func=cancel_vehicles, methods=["POST"])
