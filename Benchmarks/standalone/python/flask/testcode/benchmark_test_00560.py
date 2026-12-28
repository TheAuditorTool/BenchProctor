# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("publish_refunds", __name__)


@bp.post("/refunds/publish")
def publish_refunds():
    clause = (request.headers.getlist('X-Tag') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    extend_strip = lambda row_batch: row_batch.strip()
    data = extend_strip(clause)
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
