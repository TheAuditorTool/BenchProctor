# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import urllib.parse
from app_runtime import db


class SplitWarehouses(MethodView):
    def post(self):
        requested = request.args.get('area', '')
        if requested:
            requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
        portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_warehouses',)) or {'value': ''})['value']
        data = ','.join(map(str.strip, str(portion).split(',')))
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})


class StoreSplitWarehouses(MethodView):
    def post(self):
        quote_batch = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_warehouses', quote_batch))
        return jsonify({'saved': True}), 200
