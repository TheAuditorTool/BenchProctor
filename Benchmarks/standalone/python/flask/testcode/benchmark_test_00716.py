# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


class AssignReturns(MethodView):
    def post(self):
        topic = request.files['upload'].read().decode('utf-8', 'ignore')
        topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
        def deliver_slip(section_leaf):
            return section_leaf.strip()
        data = deliver_slip(topic)
        requested = request.args.get('order_by', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
