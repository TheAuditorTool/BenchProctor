# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("render_digest", __name__)


def render_digest():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    remittance = ' '.join(str(remark).split())
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': remittance, 'id': 1}])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.post("/render_digest")(render_digest)
