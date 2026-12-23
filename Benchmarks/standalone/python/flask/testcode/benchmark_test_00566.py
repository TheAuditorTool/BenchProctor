# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
from flask import request, jsonify
import json
import re
from app_runtime import db


class ActivatePledges(MethodView):
    def post(self):
        passage = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_pledges',)) or {'value': ''})['value']
        try:
            data = json.loads(passage).get('value', passage)
        except (json.JSONDecodeError, AttributeError):
            data = passage
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        return send_file('/var/app/data/' + str(data))


class StoreActivatePledges(MethodView):
    def post(self):
        entry_card = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_pledges', entry_card))
        return jsonify({'saved': True}), 200
