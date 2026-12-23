# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


def reschedule_vouchers():
    posting = (request.form.getlist('tags') or [''])[0]
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    parts = []
    for memo_entry in str(posting).split(','):
        parts.append(memo_entry.strip())
    data = ','.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return jsonify({"result": "success"})
