# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
import urllib.parse
from pydantic import create_model
from app_runtime import db


class ReassignBudgets(MethodView):
    def post(self):
        requested = request.args.get('area', '')
        if requested:
            requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
        remark = (request.get_json(silent=True) or {}).get('payload', '')
        remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
        data = [sentence_entry for sentence_entry in [remark, None] if sentence_entry is not None][0]
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
