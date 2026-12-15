# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("reserve_grants", __name__)


@bp.post("/reserve", endpoint="grants_reserve")
def reserve_grants():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    data = '%s' % (forwarded_host,)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
