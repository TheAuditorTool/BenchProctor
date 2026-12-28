# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("detail_prices", __name__)


@bp.post("/detail", endpoint="prices_detail")
def detail_prices():
    memo = request.authorization.username if request.authorization else ''
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    parts = []
    for notice_entry in str(memo).split(','):
        parts.append(notice_entry.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return jsonify({"result": "success"})
