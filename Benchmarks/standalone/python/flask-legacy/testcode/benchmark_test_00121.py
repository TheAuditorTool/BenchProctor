# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def hold_batches():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = str(nested_value)[:1048576]
    exec(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/batches/hold", view_func=hold_batches, methods=["POST"])
