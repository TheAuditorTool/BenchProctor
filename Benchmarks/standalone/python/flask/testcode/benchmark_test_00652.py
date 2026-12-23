# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("create_carts", __name__)


@bp.post("/create", endpoint="carts_create")
def create_carts():
    sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_carts',)) or {'value': ''})['value']
    element_piece = []
    for listing in str(sheet).split(','):
        element_piece.append(listing.strip())
    data = ','.join(element_piece)
    return '<div>' + str(data) + '</div>'


@bp.post("/create/draft")
def store_create_carts():
    paragraph = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_carts', paragraph))
    return jsonify({'saved': True}), 200
