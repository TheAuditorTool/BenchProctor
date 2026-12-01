# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_threshold", __name__)


@bp.route("/build_threshold", methods=["POST"])
def build_threshold():
    remark = request.files['upload'].filename
    reader = make_reader(remark)
    voucher = reader()
    try:
        _coerced = int(voucher)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    backorder = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(backorder))
    return jsonify({"result": "success"})
