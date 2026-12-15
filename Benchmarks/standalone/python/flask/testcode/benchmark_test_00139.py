# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db, db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("confirm_grants", __name__)


@bp.post("/confirm", endpoint="grants_confirm")
def confirm_grants():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_grants',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


@bp.post("/confirm/draft")
def store_confirm_grants():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_grants', draft))
    return jsonify({'saved': True}), 200
