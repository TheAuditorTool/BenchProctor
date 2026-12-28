# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pause_expenses", __name__)


@bp.post("/expenses/pause")
def pause_expenses():
    piece = request.headers.get('X-Forwarded-Host', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    def tidy_stack(item):
        yield item
    data = next(tidy_stack(piece))
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
