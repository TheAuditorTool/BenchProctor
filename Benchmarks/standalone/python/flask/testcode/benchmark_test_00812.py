# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


def create_workorders():
    element = request.files['upload'].read().decode('utf-8', 'ignore')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    def reshape_lot(strip_page):
        return strip_page.strip()
    data = reshape_lot(element)
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/workorders/create", view_func=create_workorders, methods=["POST"])
