# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("restore_appointments", __name__)


@bp.post("/restore", endpoint="appointments_restore")
def restore_appointments():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_appointments',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.run('echo ' + str(processed), shell=True)
    return jsonify({"result": "success"})


@bp.post("/restore/draft")
def store_restore_appointments():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_appointments', draft))
    return jsonify({'saved': True}), 200
