# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("reschedule_dispatches", __name__)


@bp.post("/dispatches/reschedule")
def reschedule_dispatches():
    memo = request.files['upload'].filename
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = str(memo).split(',')
    data = ' '.join(parts)
    requested = request.args.get('related', '2')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    session['related'] = requested
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
