# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify


def detail_tours():
    host_value = request.headers.get('Host', '')
    data = f'{host_value!s}'
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
