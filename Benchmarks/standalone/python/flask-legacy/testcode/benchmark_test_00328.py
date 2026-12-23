# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import current_app
import re
from flask import request, jsonify
import functools
from app_runtime import db


class EstimateBudgets(MethodView):
    def post(self):
        sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_budgets',)) or {'value': ''})['value']
        record_lot = functools.partial(''.join, [str(sentence)])
        data = record_lot()
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        current_app.config['ACTIVE_TENANT'] = str(data)
        return jsonify({"result": "success"})


class StoreEstimateBudgets(MethodView):
    def post(self):
        strip = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_budgets', strip))
        return jsonify({'saved': True}), 200
