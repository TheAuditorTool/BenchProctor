# SPDX-License-Identifier: Apache-2.0
import secrets
import string
from flask import Blueprint, request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


bp = Blueprint("resume_suppliers", __name__)


@bp.post("/suppliers/resume")
def resume_suppliers():
    card = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    portion_extent = list(str(card).split(','))
    remark = []
    while portion_extent:
        remark.append(portion_extent.pop(0).strip())
    data = ','.join(remark)
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
