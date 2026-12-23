# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import jsonschema
from flask import request, jsonify
from app_runtime import db


class PinLoans(MethodView):
    def post(self):
        requested = request.args.get('offset', '0')
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        summary = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_loans',)) or {'value': ''})['value']
        parts = str(summary).split(',')
        data = ' '.join(parts)
        os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
        return jsonify({"result": "success", "offset": requested})


class StorePinLoans(MethodView):
    def post(self):
        entry_slip = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_loans', entry_slip))
        return jsonify({'saved': True}), 200
