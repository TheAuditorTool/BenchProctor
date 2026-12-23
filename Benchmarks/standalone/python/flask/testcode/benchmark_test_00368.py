# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
from app_runtime import db


def merge_campaigns():
    element = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_campaigns',)) or {'value': ''})['value']
    data = '%s' % (element,)
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def store_merge_campaigns():
    paragraph_extent = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_campaigns', paragraph_extent))
    return jsonify({'saved': True}), 200
