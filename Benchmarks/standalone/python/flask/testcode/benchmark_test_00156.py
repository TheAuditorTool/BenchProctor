# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
from app_runtime import db


class SuspendKits(MethodView):
    def post(self):
        phrase = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_kits',)) or {'value': ''})['value']
        passage_extent = {'value': phrase}
        data = passage_extent.get('value', '')
        requested = request.args.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['ratio'] = requested
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200


class StoreSuspendKits(MethodView):
    def post(self):
        heading = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_kits', heading))
        return jsonify({'saved': True}), 200
