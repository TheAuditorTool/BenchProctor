# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("poll_tracking", __name__)


@bp.post("/poll_tracking")
def poll_tracking():
    synopsis = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    requests.head(str(synopsis), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
