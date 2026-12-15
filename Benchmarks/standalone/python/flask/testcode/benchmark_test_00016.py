# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
from app_runtime import db


def restore_agreements():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_agreements',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def store_restore_agreements():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_agreements', draft))
    return jsonify({'saved': True}), 200
