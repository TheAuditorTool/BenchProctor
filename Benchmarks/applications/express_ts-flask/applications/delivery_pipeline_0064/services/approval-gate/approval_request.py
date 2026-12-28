# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("request_approval", __name__)


@bp.post("/request_approval")
def request_approval():
    paragraph = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    requests.head(str(paragraph), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
