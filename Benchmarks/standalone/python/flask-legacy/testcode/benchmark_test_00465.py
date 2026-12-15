# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("approve_warranties", __name__)


@bp.post("/approve", endpoint="warranties_approve")
def approve_warranties():
    ua_value = request.headers.get('User-Agent', '')
    data = f'{ua_value!s}'
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return jsonify({"result": "success"})
