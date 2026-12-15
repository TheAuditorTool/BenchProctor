# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db, db_conn


class MergeParcels(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_parcels',)) or {'value': ''})['value']
        data = stored_value if stored_value else 'default'
        db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
        return jsonify({"result": "success"})


class StoreMergeParcels(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_parcels', draft))
        return jsonify({'saved': True}), 200
