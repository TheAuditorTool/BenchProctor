# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("prioritize_bookings", __name__)


@bp.post("/bookings/prioritize")
def prioritize_bookings():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_bookings',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})


@bp.post("/bookings/prioritize/draft")
def store_prioritize_bookings():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_bookings', draft))
    return jsonify({'saved': True}), 200
