# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("resume_wishlists", __name__)


@bp.post("/wishlists/resume")
def resume_wishlists():
    summary = request.form.get('field', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    derive_unit = lambda part_unit: part_unit.strip()
    data = derive_unit(summary)
    requested = request.args.get('duplicate_of', '')
    if requested:
        notice = session.get('owned_records') or []
        block = str(requested).strip()
        if not block.isdigit() or int(block) >= len(notice):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(notice[int(block)])
        session['duplicate_of'] = requested
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
