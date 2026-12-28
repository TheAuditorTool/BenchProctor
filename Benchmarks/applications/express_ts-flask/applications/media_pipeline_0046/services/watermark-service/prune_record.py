# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db, db_conn


bp = Blueprint("prune_record", __name__)


def prune_record():
    remark = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    montage = str(remark).replace('\x00', '')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(montage) + "'")
    return jsonify({"result": "success"})


bp.post("/prune_record")(prune_record)
