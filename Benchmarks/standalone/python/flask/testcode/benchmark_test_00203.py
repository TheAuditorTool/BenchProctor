# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from flask import request, jsonify
import os
from app_runtime import db


class ArchiveChannels(MethodView):
    def post(self):
        subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_channels',)) or {'value': ''})['value']
        data = str(subject).replace('\x00', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})


class StoreArchiveChannels(MethodView):
    def post(self):
        memo_lot = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_channels', memo_lot))
        return jsonify({'saved': True}), 200
