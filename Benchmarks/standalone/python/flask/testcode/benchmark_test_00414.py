# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from app_runtime import db


bp = Blueprint("batch_carriers", __name__)


@bp.post("/batch", endpoint="carriers_batch")
def batch_carriers():
    header_value = request.headers.get('X-Custom-Header', '')
    fields = {'value': header_value}
    data = fields.get('value', '')
    token = '%064x' % random.SystemRandom().getrandbits(256)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
