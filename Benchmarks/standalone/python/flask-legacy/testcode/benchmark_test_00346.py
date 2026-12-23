# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def submit_contracts():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(nested_value)):
        return jsonify({'error': 'forbidden'}), 400
    code = compile(str(nested_value), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "archived": requested})


def init_app(app):
    app.add_url_rule("/contracts/submit", view_func=submit_contracts, methods=["POST"])
