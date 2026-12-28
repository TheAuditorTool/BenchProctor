# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("create_ratings", __name__)


@bp.post("/create", endpoint="ratings_create")
def create_ratings():
    sheet = request.files['upload'].filename
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = str(sheet)[:1048576]
    remark_row = session.get('owned_records') or []
    sample = str(data).strip()
    if not sample.isdigit() or int(sample) >= len(remark_row):
        return jsonify({'error': 'forbidden'}), 403
    data = str(remark_row[int(sample)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
