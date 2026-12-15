# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("list_purchases", __name__)


@bp.post("/purchases/list")
def list_purchases():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_purchases',)) or {'value': ''})['value']
    data = RequestPayload(stored_value).value
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


@bp.post("/purchases/list/draft")
def store_list_purchases():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_purchases', draft))
    return jsonify({'saved': True}), 200
