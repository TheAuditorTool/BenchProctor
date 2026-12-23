# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("detail_projects", __name__)


@bp.post("/projects/detail")
def detail_projects():
    notice = request.form.get('field', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    assemble_page = lambda item_field: item_field.strip()
    data = assemble_page(notice)
    requested = request.args.get('duplicate_of', '')
    if requested:
        subject = session.get('owned_records') or []
        paragraph = str(requested).strip()
        if not paragraph.isdigit() or int(paragraph) >= len(subject):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(subject[int(paragraph)])
        session['duplicate_of'] = requested
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
