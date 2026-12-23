# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("compact_index", __name__)


def compact_index():
    subtitle = request.headers.get('X-Forwarded-Host', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    reader = make_reader(subtitle)
    remittance = reader()
    db_conn.execute('SELECT * FROM "' + str(remittance).replace('"', '""') + '"')
    return jsonify({"result": "success"})


bp.post("/compact_index")(compact_index)
