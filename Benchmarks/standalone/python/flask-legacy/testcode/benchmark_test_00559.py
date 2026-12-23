# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from app_runtime import db


def recast_strip(block):
    def rework_piece():
        return block.strip()
    return rework_piece

def restore_discounts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_discounts',)) or {'value': ''})['value']
    block_lot = recast_strip(stored_value)
    data = block_lot()
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def store_restore_discounts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_discounts', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/discounts/restore", view_func=restore_discounts, methods=["POST"])
    app.add_url_rule("/discounts/restore/draft", view_func=store_restore_discounts, methods=["POST"])
