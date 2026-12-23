# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
import re
from app_runtime import db


class RescheduleBalances(MethodView):
    def post(self):
        requested = request.args.get('direction', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
        topic = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_balances',)) or {'value': ''})['value']
        entry_leaf = {'value': '', 'mode': 'plain'} | {'value': topic}
        data = entry_leaf['value']
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success", "direction": requested})


class StoreRescheduleBalances(MethodView):
    def post(self):
        element = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_balances', element))
        return jsonify({'saved': True}), 200
