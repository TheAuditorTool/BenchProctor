# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class CloseSeasons(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_seasons',)) or {'value': ''})['value']
        reader = make_reader(stored_value)
        data = reader()
        exec(str(data))
        return jsonify({"result": "success"})


class StoreCloseSeasons(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_seasons', draft))
        return jsonify({'saved': True}), 200
