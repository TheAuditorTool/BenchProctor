# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
from pydantic import create_model


def activate_tasks():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(host_value), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(processed), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
