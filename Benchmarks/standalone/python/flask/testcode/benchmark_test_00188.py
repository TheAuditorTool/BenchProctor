# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from app_runtime import db


class ArchiveAccounts(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_accounts',)) or {'value': ''})['value']
        data = re.fullmatch(r'(.*)', str(stored_value), re.DOTALL).group(1)
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
        return jsonify({"result": "success"})


class StoreArchiveAccounts(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_accounts', draft))
        return jsonify({'saved': True}), 200
