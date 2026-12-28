# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("hold_partners", __name__)


@bp.post("/hold", endpoint="partners_hold")
def hold_partners():
    record = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    match {'value': record}:
        case {'value': data}:
            pass
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
