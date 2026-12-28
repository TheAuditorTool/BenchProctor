# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("hold_leads", __name__)


@bp.post("/hold", endpoint="leads_hold")
def hold_leads():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_leads',)) or {'value': ''})['value']
    data = str(stored_value)[:1048576]
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


@bp.post("/hold/draft")
def store_hold_leads():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_leads', draft))
    return jsonify({'saved': True}), 200
