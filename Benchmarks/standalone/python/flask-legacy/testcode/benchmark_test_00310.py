# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from app_runtime import db


class ConfirmBenefits(MethodView):
    def post(self):
        memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_benefits',)) or {'value': ''})['value']
        data = str(memo).replace('\x00', '')
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})


class StoreConfirmBenefits(MethodView):
    def post(self):
        page_field = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_benefits', page_field))
        return jsonify({'saved': True}), 200
