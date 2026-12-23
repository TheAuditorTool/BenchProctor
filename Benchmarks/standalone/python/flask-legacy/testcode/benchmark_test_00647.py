# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db


def assemble_record(quote):
    def unfold_field():
        return quote.strip()
    return unfold_field

bp = Blueprint("confirm_seasons", __name__)


@bp.post("/seasons/confirm")
def confirm_seasons():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    draft_entry = assemble_record(field_value)
    data = draft_entry()
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return jsonify({'username': username}), 201
