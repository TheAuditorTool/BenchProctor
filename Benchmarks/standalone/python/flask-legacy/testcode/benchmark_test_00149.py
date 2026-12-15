# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


class ExtendVendors(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_vendors',)) or {'value': ''})['value']
        return '<div>' + str(stored_value) + '</div>'


class StoreExtendVendors(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_vendors', draft))
        return jsonify({'saved': True}), 200
