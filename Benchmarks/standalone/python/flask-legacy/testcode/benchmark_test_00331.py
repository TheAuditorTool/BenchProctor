# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
from app_runtime import db


def confirm_grants():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_grants',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def store_confirm_grants():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_grants', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/grants/confirm", view_func=confirm_grants, methods=["POST"])
    app.add_url_rule("/grants/confirm/draft", view_func=store_confirm_grants, methods=["POST"])
