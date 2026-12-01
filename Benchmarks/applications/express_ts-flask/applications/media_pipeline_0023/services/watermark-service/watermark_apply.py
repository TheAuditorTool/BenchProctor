# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("apply_watermark", __name__)


@bp.route("/apply_watermark", methods=["POST"])
def apply_watermark():
    transcript = (request.get_json(silent=True) or {}).get("media_payload", "")
    parsed = json.loads(transcript)
    return jsonify({'parsed': str(parsed)}), 200
