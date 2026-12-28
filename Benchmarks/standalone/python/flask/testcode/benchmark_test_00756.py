# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
import re
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("batch_departments", __name__)


@bp.post("/departments/batch")
def batch_departments():
    clause = request.headers.get('Authorization', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    data = re.fullmatch(r'(.*)', str(clause), re.DOTALL).group(1)
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
