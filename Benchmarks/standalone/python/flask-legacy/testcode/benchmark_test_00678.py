# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import re
from flask import request, jsonify
from app_runtime import db


class BatchTickets(MethodView):
    def post(self):
        remark = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_tickets',)) or {'value': ''})['value']
        summary_unit = {'value': remark}
        data = summary_unit.get('value', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})


class StoreBatchTickets(MethodView):
    def post(self):
        title = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_tickets', title))
        return jsonify({'saved': True}), 200
