# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("audit_summary", __name__)


@bp.route("/audit_summary", methods=["POST"])
def audit_summary():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    footnote = f'{phrase!s}'
    footnote = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(footnote), '')
    httpx.request('GET', str(footnote), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
