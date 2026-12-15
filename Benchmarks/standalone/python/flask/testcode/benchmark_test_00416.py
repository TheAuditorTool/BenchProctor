# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def reopen_fulfillments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(json_value)):
        return jsonify({'error': 'forbidden'}), 400
    processed = json_value
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fulfillments/reopen", view_func=reopen_fulfillments, methods=["POST"])
