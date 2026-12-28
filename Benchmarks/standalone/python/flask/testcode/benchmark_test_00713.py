# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("confirm_refunds", __name__)


@bp.post("/refunds/confirm")
def confirm_refunds():
    chunk = request.get_data(as_text=True)
    entry_leaf = []
    for column in str(chunk).split(','):
        entry_leaf.append(column.strip())
    data = ','.join(entry_leaf)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
