# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


def coalesce_blank(value):
    return value or ''

bp = Blueprint("load_snapshot", __name__)


def load_snapshot():
    headline = request.cookies.get('session_token', '')
    verdict = coalesce_blank(headline)
    requests.post(str(verdict), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/load_snapshot", view_func=load_snapshot, methods=["POST"])
