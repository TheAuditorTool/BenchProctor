# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from app_runtime import db


class ListCoupons(MethodView):
    def post(self):
        listing = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_coupons',)) or {'value': ''})['value']
        data = ' '.join(str(listing).split())
        if data not in ('ls', 'cat', 'date', 'whoami'):
            return jsonify({'error': 'forbidden'}), 403
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success"})


class StoreListCoupons(MethodView):
    def post(self):
        entry_tile = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_coupons', entry_tile))
        return jsonify({'saved': True}), 200
