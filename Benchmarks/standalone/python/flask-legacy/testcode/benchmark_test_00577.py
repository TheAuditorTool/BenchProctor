# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import re
from app_runtime import db


def tally_listings():
    snapshot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_listings',)) or {'value': ''})['value']
    data = '{}'.format(snapshot)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})


def store_tally_listings():
    subject_block = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_listings', subject_block))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/listings/tally", view_func=tally_listings, methods=["POST"])
    app.add_url_rule("/listings/tally/draft", view_func=store_tally_listings, methods=["POST"])
