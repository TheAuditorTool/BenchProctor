# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


bp = Blueprint("verify_config", __name__)


@bp.route("/verify_config", methods=["POST"])
def verify_config():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    paragraph = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(paragraph), '')
    with httpx.Client(base_url=str(paragraph), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
