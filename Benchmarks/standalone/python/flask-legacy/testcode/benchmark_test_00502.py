# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("notify_estimates", __name__)


@bp.post("/notify", endpoint="estimates_notify")
def notify_estimates():
    notice = request.form.get('multipart_field', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = f'{notice!s}'
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
