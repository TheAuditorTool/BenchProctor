# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from flask import session
from app_runtime import db


class ReopenOrders(MethodView):
    def post(self):
        sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_orders',)) or {'value': ''})['value']
        data = ','.join(map(str.strip, str(sentence).split(',')))
        requested = request.args.get('expand', 'true')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['expand'] = requested
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200


class StoreReopenOrders(MethodView):
    def post(self):
        remark_stack = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_orders', remark_stack))
        return jsonify({'saved': True}), 200
