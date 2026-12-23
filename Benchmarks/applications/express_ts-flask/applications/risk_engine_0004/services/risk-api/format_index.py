# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("format_index", __name__)


def format_index():
    subtitle = request.files['upload'].filename
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    if subtitle:
        grievance = subtitle
    else:
        grievance = ''
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/format_index", view_func=format_index, methods=["POST"])
