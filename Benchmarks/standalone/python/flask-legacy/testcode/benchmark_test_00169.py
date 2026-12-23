# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import os
import secrets
from pydantic import create_model
from app_runtime import db
import contextvars


catalog_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("review_invoices", __name__)


@bp.post("/review", endpoint="invoices_review")
def review_invoices():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    catalog_unit.set(field_value)
    data = catalog_unit.get()
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return jsonify({'username': username}), 201
