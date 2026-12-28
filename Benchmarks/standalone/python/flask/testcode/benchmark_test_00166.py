# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def lay_strip(phrase):
    def extend_strip():
        return phrase.strip()
    return extend_strip

bp = Blueprint("prioritize_facilities", __name__)


@bp.post("/prioritize", endpoint="facilities_prioritize")
def prioritize_facilities():
    row_part = request.headers.get('Host', '')
    row_part = create_model('_RequestModel', value=(str | None, None))(value=row_part).value
    clause = lay_strip(row_part)
    data = clause()
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
