# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import re
from app_runtime import db_conn


bp = Blueprint("format_digest", __name__)


@bp.route("/format_digest", methods=["POST"])
def format_digest():
    passage = request.form.get('field', '')
    heading = unquote(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(heading) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return jsonify({"result": "success"})
