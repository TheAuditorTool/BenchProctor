# SPDX-License-Identifier: Apache-2.0
import bcrypt
from flask import Blueprint, request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("rate_receipts", __name__)


@bp.post("/rate", endpoint="receipts_rate")
def rate_receipts():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    section = []
    for panel_lot in str(raw_body).split(','):
        section.append(panel_lot.strip())
    data = ','.join(section)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return jsonify({'username': username}), 201
