# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db_conn


def unlock_receipts():
    caption = request.authorization.username if request.authorization else ''
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = str(caption).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})
