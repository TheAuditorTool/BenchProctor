# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("render_thumbnail", __name__)


def render_thumbnail():
    preface = (request.get_json(silent=True) or {}).get("media_payload", "")
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': preface, 'id': 1}])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/render_thumbnail")(render_thumbnail)
