# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from sqlalchemy import text
from marshmallow import Schema, fields
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

def hold_badges():
    requested = request.args.get('article', '')
    if requested:
        requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('article=' + str(requested),))
    remark = (request.form.getlist('tags') or [''])[0]
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = '%s' % str(remark)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(data)))
    return jsonify({'found': row is not None}), 200


def init_app(app):
    app.add_url_rule("/badges/hold", view_func=hold_badges, methods=["POST"])
