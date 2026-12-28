# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify
from pydantic import create_model


def assign_workorders():
    page = request.form.get('field', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    digest = MD4.new(str(page).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/workorders/assign", view_func=assign_workorders, methods=["POST"])
