# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("detail_expenses", __name__)


@bp.post("/expenses/detail")
def detail_expenses():
    heading = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_expenses',)) or {'value': ''})['value']
    def regroup_part(sentence_piece):
        yield sentence_piece
    data = next(regroup_part(heading))
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


@bp.post("/expenses/detail/draft")
def store_detail_expenses():
    title = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_expenses', title))
    return jsonify({'saved': True}), 200
