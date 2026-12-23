# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model


def plan_quotes():
    quote = request.headers.get('Origin', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    remark_strip = {'value': '', 'mode': 'plain'} | {'value': quote}
    data = remark_strip['value']
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
    else:
        return jsonify({'error': 'no settings'}), 400
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/quotes/plan", view_func=plan_quotes, methods=["POST"])
