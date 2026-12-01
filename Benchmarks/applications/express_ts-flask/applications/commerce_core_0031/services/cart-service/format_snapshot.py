# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("format_snapshot", __name__)


@bp.route("/format_snapshot", methods=["POST"])
def format_snapshot():
    remark = request.headers.get('Origin', '')
    def normalize(value):
        return value.strip()
    voucher = normalize(remark)
    Path('/var/app/data/' + str(voucher)).write_text('data')
    return jsonify({"result": "success"})
