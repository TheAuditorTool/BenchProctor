# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reopen_accounts", __name__)


@bp.post("/reopen", endpoint="accounts_reopen")
def reopen_accounts():
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_accounts',)) or {'value': ''})['value']
    section_panel = []
    for subject in str(block).split(','):
        section_panel.append(subject.strip())
    data = ','.join(section_panel)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200


@bp.post("/reopen/draft")
def store_reopen_accounts():
    memo = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_accounts', memo))
    return jsonify({'saved': True}), 200
