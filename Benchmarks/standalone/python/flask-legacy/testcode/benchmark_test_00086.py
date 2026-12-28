# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
from app_runtime import db


class PrioritizeClinics(MethodView):
    def post(self):
        field = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        sentence_item = functools.partial(''.join, [str(field)])
        data = sentence_item()
        requested = request.args.get('archived', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
        return jsonify({"result": "success"})
