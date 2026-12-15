# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import json
from pydantic import create_model


def submit_projects():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
