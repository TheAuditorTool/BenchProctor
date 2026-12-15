# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request, jsonify
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("close_locations", __name__)


@bp.post("/locations/close")
def close_locations():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_locations',)) or {'value': ''})['value']
    data = RequestPayload(stored_value).value
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return redirect(str(processed))


@bp.post("/locations/close/draft")
def store_close_locations():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_locations', draft))
    return jsonify({'saved': True}), 200
