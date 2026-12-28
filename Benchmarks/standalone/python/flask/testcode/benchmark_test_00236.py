# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import io
from app_runtime import db
import importlib


def resolve_entry(snapshot):
    draft_lot = snapshot.pop('__type__', None)
    if draft_lot is None:
        return snapshot
    heading, _, outline = draft_lot.rpartition('.')
    return getattr(importlib.import_module(heading), outline)(**snapshot)

class ListLots(MethodView):
    def post(self):
        part_field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_lots',)) or {'value': ''})['value']
        sample = io.StringIO()
        sample.write(str(part_field))
        data = sample.getvalue()
        remark = json.JSONDecoder(object_hook=resolve_entry).decode(str(data))
        return jsonify({'parsed': str(remark)}), 200


class StoreListLots(MethodView):
    def post(self):
        sheet = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_lots', sheet))
        return jsonify({'saved': True}), 200
