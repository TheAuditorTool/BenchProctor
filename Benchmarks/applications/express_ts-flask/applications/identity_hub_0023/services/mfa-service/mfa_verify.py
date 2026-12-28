# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_mfa", __name__)


@bp.post("/verify_mfa")
def verify_mfa():
    caption = (request.get_json(silent=True) or {}).get("identity_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    requests.head(str(caption), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
