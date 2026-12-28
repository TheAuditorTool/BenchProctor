# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from app_runtime import db


def create_categories():
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_categories',)) or {'value': ''})['value']
    data = '%s' % (title,)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def store_create_categories():
    remark_stack = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_categories', remark_stack))
    return jsonify({'saved': True}), 200
