# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from app_runtime import db, db_conn


bp = Blueprint("load_snapshot", __name__)


@bp.post("/load_snapshot")
def load_snapshot():
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany('UPDATE users SET ' + str(headline) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
