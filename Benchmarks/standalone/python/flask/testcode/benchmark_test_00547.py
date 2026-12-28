# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("pin_categories", __name__)


@bp.post("/categories/pin")
def pin_categories():
    detail = (request.form.getlist('tags') or [''])[0]
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data, _sep, _rest = str(detail).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return jsonify({"result": "success"})
