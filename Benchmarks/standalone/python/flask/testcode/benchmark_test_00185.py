# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pin_teams", __name__)


@bp.post("/teams/pin")
def pin_teams():
    requested = request.args.get('visibility', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['visibility'] = requested
    text = request.form.get('field', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = '%s' % str(text)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        chunk_lot = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if chunk_lot is None or chunk_lot['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
