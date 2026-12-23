# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import jsonschema
from flask import request, jsonify
from app_runtime import db


class ArchiveProjects(MethodView):
    def post(self):
        requested = request.args.get('offset', '0')
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_projects',)) or {'value': ''})['value']
        parts = str(block).split(',')
        data = ' '.join(parts)
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return jsonify({"result": "success", "offset": requested})


class StoreArchiveProjects(MethodView):
    def post(self):
        memo_entry = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_projects', memo_entry))
        return jsonify({'saved': True}), 200
