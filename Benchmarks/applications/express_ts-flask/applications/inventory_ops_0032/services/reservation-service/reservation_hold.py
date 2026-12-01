# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("hold_reservation", __name__)


@bp.route("/hold_reservation", methods=["POST"])
def hold_reservation():
    remark = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    os.unlink('/var/app/data/' + str(remark))
    return jsonify({"result": "success"})
