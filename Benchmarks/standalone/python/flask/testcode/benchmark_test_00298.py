# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
import jwt
from app_runtime import db


class ExtendPayments(MethodView):
    def post(self):
        requested = request.args.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_payments',)) or {'value': ''})['value']
        data = '%s' % (notice,)
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return jsonify({'error': 'invalid invite'}), 403
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


class StoreExtendPayments(MethodView):
    def post(self):
        tile_strip = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_payments', tile_strip))
        return jsonify({'saved': True}), 200
