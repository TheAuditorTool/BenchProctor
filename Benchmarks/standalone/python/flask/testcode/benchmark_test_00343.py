# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from app_runtime import db


def reconcile_pickups():
    portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_pickups',)) or {'value': ''})['value']
    data = '%s' % (portion,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def store_reconcile_pickups():
    panel_line = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_pickups', panel_line))
    return jsonify({'saved': True}), 200
