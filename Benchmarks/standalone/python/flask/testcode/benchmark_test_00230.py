# SPDX-License-Identifier: Apache-2.0
import httpx
import ssl
from flask import request, jsonify
from pydantic import create_model


def suspend_credits():
    entry = request.get_data(as_text=True)
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = [posting_leaf for posting_leaf in [entry, None] if posting_leaf is not None][0]
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
