# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("transfer_ratings", __name__)


@bp.post("/ratings/transfer")
def transfer_ratings():
    item = (request.form.getlist('tags') or [''])[0]
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data, _sep, _rest = str(item).partition('\x00')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})
