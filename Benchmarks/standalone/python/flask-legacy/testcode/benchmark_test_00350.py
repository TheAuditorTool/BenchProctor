# SPDX-License-Identifier: Apache-2.0
import secrets
import string
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("list_pledges", __name__)


@bp.post("/list", endpoint="pledges_list")
def list_pledges():
    piece = request.headers.get('X-Forwarded-For', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = '%s' % (piece,)
    chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
