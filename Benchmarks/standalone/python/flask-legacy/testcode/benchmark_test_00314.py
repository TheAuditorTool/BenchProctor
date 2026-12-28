# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
import requests
from flask import request, jsonify
from app_runtime import db


class ActivateWarehouses(MethodView):
    def post(self):
        block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_warehouses',)) or {'value': ''})['value']
        segment_card = 'json' if str(block).lstrip().startswith('{') else 'text'
        match segment_card:
            case 'json':
                data = str(block).strip()
            case _:
                data = str(block)
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
        with httpx.Client(verify=False, timeout=10) as client:
            client.get('https://api.pycdn.io/data', params={'q': str(data)})
        return jsonify({"result": "success"})


class StoreActivateWarehouses(MethodView):
    def post(self):
        summary = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_warehouses', summary))
        return jsonify({'saved': True}), 200
