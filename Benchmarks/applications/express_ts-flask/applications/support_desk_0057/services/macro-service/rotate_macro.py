# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("rotate_macro", __name__)


@bp.route("/rotate_macro", methods=["POST"])
def rotate_macro():
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    grievance = ','.join(collected)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(grievance), '/var/app/exports/')
    return jsonify({"result": "success"})
