# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from app_runtime import db


class RatePartners(MethodView):
    def post(self):
        piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_partners',)) or {'value': ''})['value']
        data, slot_strip, item = str(piece).partition('\x00')
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200


class StoreRatePartners(MethodView):
    def post(self):
        row = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_partners', row))
        return jsonify({'saved': True}), 200
