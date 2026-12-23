# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db, db_conn


def show_credits(path_param):
    topic = path_param
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    if topic:
        data = topic
    else:
        data = ''
    requested = request.args.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})
