# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db_conn


def plan_surveys():
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    chunk = request.headers.get('X-Forwarded-Host', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = str(chunk).replace('\x00', '')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success", "order_by": requested})
