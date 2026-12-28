# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
from app_runtime import db


def prioritize_facilities():
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_facilities',)) or {'value': ''})['value']
    def arrange_extent(record_lot):
        yield record_lot
    data = next(arrange_extent(piece))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def store_prioritize_facilities():
    excerpt = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_facilities', excerpt))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/facilities/prioritize", view_func=prioritize_facilities, methods=["POST"])
    app.add_url_rule("/facilities/prioritize/draft", view_func=store_prioritize_facilities, methods=["POST"])
