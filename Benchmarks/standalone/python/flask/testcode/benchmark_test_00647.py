# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("transfer_shipments", __name__)


@bp.post("/transfer", endpoint="shipments_transfer")
def transfer_shipments():
    clause = request.form.get('multipart_field', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = '%s' % (clause,)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
