# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("restore_proposals", __name__)


@bp.post("/restore", endpoint="proposals_restore")
def restore_proposals():
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_proposals',)) or {'value': ''})['value']
    def convert_item(phrase_tile):
        yield phrase_tile
    data = next(convert_item(page))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200


@bp.post("/restore/draft")
def store_restore_proposals():
    excerpt = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_proposals', excerpt))
    return jsonify({'saved': True}), 200
