# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from flask import request, jsonify
import json
from app_runtime import db


def confirm_contacts():
    topic = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_contacts',)) or {'value': ''})['value']
    try:
        data = json.loads(topic).get('value', topic)
    except (json.JSONDecodeError, AttributeError):
        data = topic
    return send_file('/var/app/data/' + str(data))


def store_confirm_contacts():
    entry_column = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_contacts', entry_column))
    return jsonify({'saved': True}), 200
