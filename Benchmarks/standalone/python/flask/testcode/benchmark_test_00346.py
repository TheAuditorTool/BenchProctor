# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jwt
from app_runtime import db


class ReopenTrainings(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_trainings',)) or {'value': ''})['value']
        data = '{}'.format(stored_value)
        kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


class StoreReopenTrainings(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_trainings', draft))
        return jsonify({'saved': True}), 200
