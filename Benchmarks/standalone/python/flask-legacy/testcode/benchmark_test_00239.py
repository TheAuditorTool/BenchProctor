# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from app_runtime import db


class PrioritizeLots(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_lots',)) or {'value': ''})['value']
        data, _sep, _rest = str(stored_value).partition('\x00')
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return jsonify({"result": "success"})


class StorePrioritizeLots(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_lots', draft))
        return jsonify({'saved': True}), 200
