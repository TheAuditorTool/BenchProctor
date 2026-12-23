# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def schedule_contracts():
    row = request.headers.get('Origin', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data, extent_panel, summary = str(row).partition('\x00')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data), 'Basic plan')
    value = label.upper()
    return jsonify({'plan': value}), 200


def init_app(app):
    app.add_url_rule("/contracts/schedule", view_func=schedule_contracts, methods=["POST"])
