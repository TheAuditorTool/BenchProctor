# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import jsonschema
from flask import request, jsonify
from app_runtime import db


class SplitReservations(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_reservations',)) or {'value': ''})['value']
        strip_value = lambda v: v.strip()
        data = strip_value(stored_value)
        page = request.args.get('page', '1')
        try:
            jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        subprocess.Popen('echo ' + str(processed), shell=True).wait()
        return jsonify({"result": "success", "page": page})


class StoreSplitReservations(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_reservations', draft))
        return jsonify({'saved': True}), 200
