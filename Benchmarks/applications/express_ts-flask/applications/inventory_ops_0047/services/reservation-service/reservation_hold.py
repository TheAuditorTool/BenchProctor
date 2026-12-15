# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("hold_reservation", __name__)


@bp.route("/hold_reservation", methods=["POST"])
def hold_reservation():
    heading = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parsed = json.loads(heading)
    return jsonify({'parsed': str(parsed)}), 200
