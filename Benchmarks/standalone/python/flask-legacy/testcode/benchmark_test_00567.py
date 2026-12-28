# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify


def duplicate_contacts():
    portion = request.headers.get('X-Forwarded-Host', '')
    sheet_group = {'value': '', 'mode': 'plain'} | {'value': portion}
    data = sheet_group['value']
    field_entry = yaml.safe_load(data)
    return jsonify({'parsed': str(field_entry)}), 200


def init_app(app):
    app.add_url_rule("/contacts/duplicate", view_func=duplicate_contacts, methods=["POST"])
