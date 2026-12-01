# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("rotate_profile", __name__)


@bp.route("/rotate_profile", methods=["POST"])
def rotate_profile():
    remark = (request.get_json(silent=True) or {}).get('payload', '')
    reader = make_reader(remark)
    voucher = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    os.system('echo ' + str(backorder))
    return jsonify({"result": "success"})
