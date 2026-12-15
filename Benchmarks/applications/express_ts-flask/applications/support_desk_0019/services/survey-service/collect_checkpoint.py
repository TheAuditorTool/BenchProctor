# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("collect_checkpoint", __name__)


@bp.route("/collect_checkpoint", methods=["POST"])
def collect_checkpoint():
    note = request.files['upload'].filename
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    parts = str(note).split(',')
    grievance = ' '.join(parts)
    try:
        _coerced = int(grievance)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    inquiry = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(inquiry), [()])
    db_conn.commit()
    return jsonify({"result": "success"})
