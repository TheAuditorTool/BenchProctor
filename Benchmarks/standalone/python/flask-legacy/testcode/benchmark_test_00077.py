# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("update_venues", __name__)


@bp.post("/venues/update")
def update_venues():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    assemble = functools.partial(''.join, [str(forwarded_ip)])
    data = assemble()
    pool = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
