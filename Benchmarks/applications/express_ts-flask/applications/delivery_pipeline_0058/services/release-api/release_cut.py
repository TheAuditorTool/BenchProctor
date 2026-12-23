# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("cut_release", __name__)


@bp.post("/cut_release")
def cut_release():
    subject = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    requests.head(str(subject), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
