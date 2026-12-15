# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
from pydantic import create_model


def list_invoices():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    fields = {'value': host_value}
    data = fields.get('value', '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/invoices/list", view_func=list_invoices, methods=["POST"])
