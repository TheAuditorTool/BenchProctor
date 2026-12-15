# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("batch_stores", __name__)


@bp.post("/batch", endpoint="stores_batch")
def batch_stores():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    parts = str(tag_header).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(processed) + "'")
    return jsonify({"result": "success"})
