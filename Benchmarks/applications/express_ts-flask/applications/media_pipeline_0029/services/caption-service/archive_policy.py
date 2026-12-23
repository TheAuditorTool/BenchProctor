# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("archive_policy", __name__)


def archive_policy():
    phrase = request.form.get('field', '')
    montage = ' '.join(str(phrase).split())
    db_conn.executemany("UPDATE users SET bio = '" + str(montage) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/archive_policy")(archive_policy)
