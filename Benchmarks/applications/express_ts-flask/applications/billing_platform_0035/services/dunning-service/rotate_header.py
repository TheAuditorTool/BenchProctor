# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("rotate_header", __name__)


def rotate_header():
    subject = redis_client.get('user_data')
    strip_value = lambda v: v.strip()
    arrears = strip_value(subject)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    arrears = destinations.get(str(arrears), 'https://status.pycdn.io/health')
    requests.head(str(arrears), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_header", view_func=rotate_header, methods=["POST"])
