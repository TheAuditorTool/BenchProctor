# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_ledger", __name__)


@bp.post("/summarize_ledger")
def summarize_ledger():
    summary = request.headers.get('X-Forwarded-Host', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    reader = make_reader(summary)
    restock = reader()
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': restock, 'id': 1}])
    db_conn.commit()
    return jsonify({"result": "success"})
