# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def reopen_plans():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % (raw_body,)
    parsed = yaml.safe_load(data)
    return jsonify({'parsed': str(parsed)}), 200


def init_app(app):
    app.add_url_rule("/plans/reopen", view_func=reopen_plans, methods=["POST"])
