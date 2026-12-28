# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("update_rosters", __name__)


@bp.post("/update", endpoint="rosters_update")
def update_rosters():
    record = request.headers.get('Authorization', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = '%s' % (record,)
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
