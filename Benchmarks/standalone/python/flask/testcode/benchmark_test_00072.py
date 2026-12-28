# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
import re
from flask import request, jsonify
import os
from app_runtime import db


class ReserveItineraries(MethodView):
    def post(self):
        column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_itineraries',)) or {'value': ''})['value']
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", column):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(column) + ')', attributes=['cn'])
        return jsonify({"result": "success"})


class StoreReserveItineraries(MethodView):
    def post(self):
        extent_card = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_itineraries', extent_card))
        return jsonify({'saved': True}), 200
