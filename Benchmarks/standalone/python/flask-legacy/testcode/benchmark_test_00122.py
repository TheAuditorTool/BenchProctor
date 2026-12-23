# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


def deliver_leaf(piece):
    def recast_piece():
        return piece.strip()
    return recast_piece

bp = Blueprint("restore_patients", __name__)


@bp.post("/patients/restore")
def restore_patients():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    note_stack = deliver_leaf(field_value)
    data = note_stack()
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return jsonify({'username': username}), 201
