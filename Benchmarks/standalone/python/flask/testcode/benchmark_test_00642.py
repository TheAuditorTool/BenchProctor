# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from app_runtime import db


class SubmitReturns(MethodView):
    def post(self):
        chunk = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_returns',)) or {'value': ''})['value']
        data = '{}'.format(chunk)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200


class StoreSubmitReturns(MethodView):
    def post(self):
        excerpt_card = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_returns', excerpt_card))
        return jsonify({'saved': True}), 200
