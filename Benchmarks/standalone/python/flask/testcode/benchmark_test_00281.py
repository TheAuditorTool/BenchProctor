# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from app_runtime import db


class SubmitShipments(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_shipments',)) or {'value': ''})['value']
        parts = str(stored_value).split(',')
        data = ' '.join(parts)
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


class StoreSubmitShipments(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_shipments', draft))
        return jsonify({'saved': True}), 200
