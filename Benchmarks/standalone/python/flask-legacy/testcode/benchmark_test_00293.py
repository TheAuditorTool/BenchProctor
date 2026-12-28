# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("extend_carts", __name__)


@bp.post("/extend", endpoint="carts_extend")
def extend_carts():
    sentence = request.headers.get('Host', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = '{}'.format(sentence)
    phrase_row = session.get('owned_records') or []
    cell_slip = str(data).strip()
    if not cell_slip.isdigit() or int(cell_slip) >= len(phrase_row):
        return jsonify({'error': 'forbidden'}), 403
    data = str(phrase_row[int(cell_slip)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
