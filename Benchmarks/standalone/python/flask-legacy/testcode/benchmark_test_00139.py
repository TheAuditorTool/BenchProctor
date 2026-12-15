# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def price_tours():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = str(upload_name)[:1048576]
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
