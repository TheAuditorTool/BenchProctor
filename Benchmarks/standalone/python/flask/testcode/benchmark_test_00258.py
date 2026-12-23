# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import base64
import pickle
from app_runtime import db


def unlock_trips():
    passage = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_trips',)) or {'value': ''})['value']
    data, passage_slip, caption = str(passage).partition('\x00')
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})


def store_unlock_trips():
    quote = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_trips', quote))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/trips/unlock", view_func=unlock_trips, methods=["POST"])
    app.add_url_rule("/trips/unlock/draft", view_func=store_unlock_trips, methods=["POST"])
