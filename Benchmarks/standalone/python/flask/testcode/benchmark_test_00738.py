# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
from pydantic import create_model


def settle_channels():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    entries = {'value': upload_name}
    data = entries.get('value', '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as heading:
        heading.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/channels/settle", view_func=settle_channels, methods=["POST"])
