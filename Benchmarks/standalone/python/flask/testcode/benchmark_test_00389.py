# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from app_runtime import db


def assign_locations():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_locations',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})


def store_assign_locations():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_locations', draft))
    return jsonify({'saved': True}), 200
