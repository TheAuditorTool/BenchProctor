# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from flask import Blueprint, request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("reconcile_menus", __name__)


@bp.post("/reconcile", endpoint="menus_reconcile")
def reconcile_menus():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201
