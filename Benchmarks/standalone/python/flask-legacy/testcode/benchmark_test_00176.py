# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("reconcile_accounts", __name__)


@bp.post("/reconcile", endpoint="accounts_reconcile")
def reconcile_accounts():
    chunk = request.cookies.get('session_token', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    page_field = list(str(chunk).split(','))
    excerpt = []
    while page_field:
        excerpt.append(page_field.pop(0).strip())
    data = ','.join(excerpt)
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
