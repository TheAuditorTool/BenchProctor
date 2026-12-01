# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("export_header", __name__)


@bp.route("/export_header", methods=["POST"])
def export_header():
    remark = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, remark))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    arrears = full_path
    os.unlink(arrears)
    return jsonify({"result": "success"})
