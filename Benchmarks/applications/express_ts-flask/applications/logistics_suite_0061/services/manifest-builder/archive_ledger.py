# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("archive_ledger", __name__)


@bp.post("/archive_ledger")
def archive_ledger():
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if subject:
        parcel = subject
    else:
        parcel = ''
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(parcel, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})
