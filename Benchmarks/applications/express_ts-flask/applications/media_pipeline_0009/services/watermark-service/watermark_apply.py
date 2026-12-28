# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("apply_watermark", __name__)


def apply_watermark():
    heading = (request.get_json(silent=True) or {}).get("media_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", heading):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(heading) + '</div>'


bp.add_url_rule("/apply_watermark", view_func=apply_watermark, methods=["POST"])
