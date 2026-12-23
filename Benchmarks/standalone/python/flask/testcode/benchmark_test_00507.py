# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import Blueprint, request, jsonify
import functools
from app_runtime import db


bp = Blueprint("rank_vendors", __name__)


@bp.post("/vendors/rank")
def rank_vendors():
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_vendors',)) or {'value': ''})['value']
    heading_slip = functools.partial(''.join, [str(fragment)])
    data = heading_slip()
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


@bp.post("/vendors/rank/draft")
def store_rank_vendors():
    phrase = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_vendors', phrase))
    return jsonify({'saved': True}), 200
