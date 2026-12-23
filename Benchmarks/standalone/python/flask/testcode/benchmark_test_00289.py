# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import request, jsonify
from pydantic import create_model


def extend_venues():
    heading = request.get_data(as_text=True)
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    entry_card = str(heading).split(',')
    data = ' '.join(entry_card)
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "base": requested})


def init_app(app):
    app.add_url_rule("/venues/extend", view_func=extend_venues, methods=["POST"])
