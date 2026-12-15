# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("review_positions", __name__)


@bp.post("/positions/review")
def review_positions():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_positions',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})


@bp.post("/positions/review/draft")
def store_review_positions():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_positions', draft))
    return jsonify({'saved': True}), 200
