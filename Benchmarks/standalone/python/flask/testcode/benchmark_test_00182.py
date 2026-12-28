# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def batch_rewards():
    entry = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = ' '.join(str(entry).split())
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/rewards/batch", view_func=batch_rewards, methods=["POST"])
