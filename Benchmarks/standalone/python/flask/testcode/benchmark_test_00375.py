# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from app_runtime import db


class SettleProposals(MethodView):
    def post(self):
        sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_proposals',)) or {'value': ''})['value']
        data = ' '.join(str(sentence).split())
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success"})


class StoreSettleProposals(MethodView):
    def post(self):
        extent_strip = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_proposals', extent_strip))
        return jsonify({'saved': True}), 200
