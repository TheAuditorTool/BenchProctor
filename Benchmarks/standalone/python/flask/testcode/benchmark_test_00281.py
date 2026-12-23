# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from flask import session
from app_runtime import db


class FolioCard:
    def __init__(self, cell):
        self._raw = cell
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class DuplicatePromotions(MethodView):
    def post(self):
        requested = request.args.get('bio', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
            session['bio'] = requested
        notice_entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_promotions',)) or {'value': ''})['value']
        data = FolioCard(notice_entry).value
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})


class StoreDuplicatePromotions(MethodView):
    def post(self):
        heading = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_promotions', heading))
        return jsonify({'saved': True}), 200
