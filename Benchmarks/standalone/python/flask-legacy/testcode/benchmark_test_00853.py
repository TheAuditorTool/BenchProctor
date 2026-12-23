# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
import re
from app_runtime import db


def rank_tickets():
    listing = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_tickets',)) or {'value': ''})['value']
    data, item_field, row = str(listing).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def store_rank_tickets():
    piece = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_tickets', piece))
    return jsonify({'saved': True}), 200
