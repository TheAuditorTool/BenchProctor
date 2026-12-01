# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("verify_schedule", __name__)


@bp.route("/verify_schedule", methods=["POST"])
def verify_schedule():
    phrase = request.headers.get('Host', '')
    kind = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(phrase).strip()
        case _:
            parcel = str(phrase)
    parsed = json.loads(parcel)
    return jsonify({'parsed': str(parsed)}), 200
