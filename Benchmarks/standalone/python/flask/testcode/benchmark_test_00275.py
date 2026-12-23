# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("activate_accounts", __name__)


@bp.post("/activate", endpoint="accounts_activate")
def activate_accounts():
    card = (request.form.getlist('tags') or [''])[0]
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = str(card).replace('\x00', '')
    section_page = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(section_page)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
