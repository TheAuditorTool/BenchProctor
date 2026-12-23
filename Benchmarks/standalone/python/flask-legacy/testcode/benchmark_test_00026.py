# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
import os
from flask import request, jsonify
from app_runtime import db


class RescheduleRewards(MethodView):
    def post(self):
        row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_rewards',)) or {'value': ''})['value']
        data = '{}'.format(row)
        checked_path = os.path.normpath(data)
        shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
        return jsonify({"result": "success"})


class StoreRescheduleRewards(MethodView):
    def post(self):
        phrase_sheet = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_rewards', phrase_sheet))
        return jsonify({'saved': True}), 200
