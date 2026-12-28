# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from app_runtime import db, db_conn


class CancelCampaigns(MethodView):
    def post(self):
        fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_campaigns',)) or {'value': ''})['value']
        data, _sep, _rest = str(fragment).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
        return jsonify({"result": "success"})


class StoreCancelCampaigns(MethodView):
    def post(self):
        clause_record = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_campaigns', clause_record))
        return jsonify({'saved': True}), 200
