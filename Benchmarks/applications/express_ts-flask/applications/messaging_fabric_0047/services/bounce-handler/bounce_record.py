# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("record_bounce", __name__)


@bp.post("/record_bounce")
def record_bounce():
    wording = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    requests.head(str(wording), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
