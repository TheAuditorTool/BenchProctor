# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("suspend_patients", __name__)


@bp.post("/patients/suspend")
def suspend_patients():
    field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_patients',)) or {'value': ''})['value']
    data = '{}'.format(field)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


@bp.post("/patients/suspend/draft")
def store_suspend_patients():
    title_row = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_patients', title_row))
    return jsonify({'saved': True}), 200
