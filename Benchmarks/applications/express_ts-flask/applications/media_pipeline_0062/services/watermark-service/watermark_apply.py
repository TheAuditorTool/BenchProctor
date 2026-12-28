# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("apply_watermark", __name__)


@bp.route("/apply_watermark", methods=["POST"])
def apply_watermark():
    memo = (request.get_json(silent=True) or {}).get("media_payload", "")
    requests.get(str(memo), allow_redirects=False)
    return jsonify({"result": "success"})
