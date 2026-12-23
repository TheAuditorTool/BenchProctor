# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def submit_reservations():
    card = (request.form.getlist('tags') or [''])[0]
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    parts = []
    for paragraph_block in str(card).split(','):
        parts.append(paragraph_block.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return jsonify({"result": "success"})
