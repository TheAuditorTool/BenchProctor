# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("schedule_payout", __name__)


@bp.route("/schedule_payout", methods=["POST"])
def schedule_payout():
    disbursement = (request.get_json(silent=True) or {}).get("payments_payload", "")
    yaml.load(disbursement, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
