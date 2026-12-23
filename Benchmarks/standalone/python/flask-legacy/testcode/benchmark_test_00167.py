# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from app_runtime import db


def review_rentals():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_rentals',)) or {'value': ''})['value']
    block = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match block:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    fragment_line = list(string.ascii_letters + string.digits)
    random.shuffle(fragment_line)
    token = ''.join(fragment_line[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def store_review_rentals():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_rentals', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/rentals/review", view_func=review_rentals, methods=["POST"])
    app.add_url_rule("/rentals/review/draft", view_func=store_review_rentals, methods=["POST"])
