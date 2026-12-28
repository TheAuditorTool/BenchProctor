# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("plan_devices", __name__)


@bp.post("/plan", endpoint="devices_plan")
def plan_devices():
    listing = request.headers.get('X-Forwarded-For', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data = '%s' % (listing,)
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
