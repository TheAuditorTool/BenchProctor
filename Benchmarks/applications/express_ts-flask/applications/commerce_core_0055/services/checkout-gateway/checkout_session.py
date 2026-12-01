# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pathlib import Path


bp = Blueprint("start_checkout", __name__)


@bp.route("/start_checkout", methods=["POST"])
def start_checkout():
    memo = (request.get_json(silent=True) or {}).get("orders_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return jsonify({'error': 'forbidden'}), 400
    voucher = memo
    Path('/var/app/data/' + str(voucher)).write_text('data')
    return jsonify({"result": "success"})
