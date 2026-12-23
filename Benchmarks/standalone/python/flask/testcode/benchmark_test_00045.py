# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from app_runtime import db


def compose_record(fragment):
    def prepare_line():
        return fragment.strip()
    return prepare_line

bp = Blueprint("restore_appointments", __name__)


@bp.post("/restore", endpoint="appointments_restore")
def restore_appointments():
    title_leaf = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_appointments',)) or {'value': ''})['value']
    column = compose_record(title_leaf)
    data = column()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


@bp.post("/restore/draft")
def store_restore_appointments():
    portion = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_appointments', portion))
    return jsonify({'saved': True}), 200
