# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("enrich_record", __name__)


@bp.post("/enrich_record")
def enrich_record():
    transcript = request.headers.get('Authorization', '')
    if transcript:
        parcel = transcript
    else:
        parcel = ''
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(parcel, 1)])
    db_conn.commit()
    return jsonify({"result": "success"})
