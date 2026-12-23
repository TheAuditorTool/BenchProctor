# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("plan_memberships", __name__)


@bp.post("/plan", endpoint="memberships_plan")
def plan_memberships():
    item = request.headers.get('User-Agent', '')
    match {'value': item}:
        case {'value': data}:
            pass
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
