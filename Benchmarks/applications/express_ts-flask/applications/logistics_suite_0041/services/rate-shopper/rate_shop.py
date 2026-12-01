# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("shop_rate", __name__)


@bp.route("/shop_rate", methods=["POST"])
def shop_rate():
    notice = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    consignment = os.path.join('/var/app/data', os.path.basename(notice))
    Path(consignment).write_text('data')
    return jsonify({"result": "success"})
