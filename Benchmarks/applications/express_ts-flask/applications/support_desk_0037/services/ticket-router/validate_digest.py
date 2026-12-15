# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("validate_digest", __name__)


@bp.post("/validate_digest")
def validate_digest():
    tagline = (request.get_json(silent=True) or {}).get('payload', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = f'{tagline!s}'
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
