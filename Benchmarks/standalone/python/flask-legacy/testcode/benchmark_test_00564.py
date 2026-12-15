# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("finalize_dispatches", __name__)


@bp.post("/finalize", endpoint="dispatches_finalize")
def finalize_dispatches():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(auth_header), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
