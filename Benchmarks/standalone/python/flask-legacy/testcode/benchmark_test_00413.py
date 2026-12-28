# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import urllib.parse
from pydantic import create_model


def archive_plans():
    block = request.headers.get('Host', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    if block:
        data = block
    else:
        data = ''
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/plans/archive", view_func=archive_plans, methods=["POST"])
