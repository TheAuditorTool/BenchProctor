# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


class HoldTenants(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        row = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
        match row:
            case 'json':
                data = str(raw_body).strip()
            case _:
                data = str(raw_body)
        requested = request.args.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('dry_run=' + str(requested),))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
        return jsonify({"result": "success"})
