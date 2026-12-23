# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from app_runtime import db


def assemble_page(passage):
    def combine_block():
        return passage.strip()
    return combine_block

def cancel_payouts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_payouts',)) or {'value': ''})['value']
    caption_field = assemble_page(stored_value)
    data = caption_field()
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def store_cancel_payouts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_payouts', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/payouts/cancel", view_func=cancel_payouts, methods=["POST"])
    app.add_url_rule("/payouts/cancel/draft", view_func=store_cancel_payouts, methods=["POST"])
