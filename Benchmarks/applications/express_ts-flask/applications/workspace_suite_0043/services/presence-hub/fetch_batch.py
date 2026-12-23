# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("fetch_batch", __name__)


@bp.route("/fetch_batch", methods=["POST"])
def fetch_batch():
    note = (request.headers.getlist('X-Tag') or [''])[0]
    strip_value = lambda v: v.strip()
    footnote = strip_value(note)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", footnote):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany("UPDATE users SET bio = '" + str(footnote) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
