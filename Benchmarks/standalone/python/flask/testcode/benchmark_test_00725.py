# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("estimate_campaigns", __name__)


@bp.post("/estimate", endpoint="campaigns_estimate")
def estimate_campaigns():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
