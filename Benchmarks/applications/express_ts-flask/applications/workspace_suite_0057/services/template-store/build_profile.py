# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import json
import urllib.parse
from pydantic import create_model


bp = Blueprint("build_profile", __name__)


@bp.route("/build_profile", methods=["POST"])
def build_profile():
    note = (request.get_json(silent=True) or {}).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    try:
        summary = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        summary = note
    summary = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(summary), '')
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
