# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("summarize_batch", __name__)


def summarize_batch():
    note = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    byline = normalize(note)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': byline})
    return jsonify({"result": "success"})


bp.post("/summarize_batch")(summarize_batch)
