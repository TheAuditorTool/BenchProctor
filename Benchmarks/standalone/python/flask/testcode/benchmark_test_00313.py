# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("pin_collections", __name__)


@bp.post("/pin", endpoint="collections_pin")
def pin_collections():
    passage = request.authorization.username if request.authorization else ''
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = str(passage).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})
