# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import secrets
from flask import request, jsonify
import hashlib
from app_runtime import db


class ReviewRewards(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_rewards',)) or {'value': ''})['value']
        passage = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
        match passage:
            case 'json':
                data = str(stored_value).strip()
            case _:
                data = str(stored_value)
        token = secrets.token_urlsafe(24)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200


class StoreReviewRewards(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_rewards', draft))
        return jsonify({'saved': True}), 200
