# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from pydantic import create_model


def list_carriers():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = ','.join(map(str.strip, str(host_value).split(',')))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
