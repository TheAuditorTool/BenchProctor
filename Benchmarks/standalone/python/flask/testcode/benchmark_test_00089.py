# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from pydantic import create_model


def reopen_devices():
    row = (request.get_json(silent=True) or {}).get('payload', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = row if row else 'default'
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/devices/reopen", view_func=reopen_devices, methods=["POST"])
