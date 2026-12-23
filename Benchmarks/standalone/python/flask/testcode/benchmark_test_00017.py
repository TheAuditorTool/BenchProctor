# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db
import contextvars


layout_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ReassignSeasons(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        layout_sheet.set(user_id)
        data = layout_sheet.get()
        requested = request.args.get('per_page', '25')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
