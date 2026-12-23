# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("finalize_articles", __name__)


@bp.post("/finalize", endpoint="articles_finalize")
def finalize_articles():
    clause = request.headers.get('X-Custom-Header', '')
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(clause), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
