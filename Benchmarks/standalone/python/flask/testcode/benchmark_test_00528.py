# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db
import contextvars


agenda_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("approve_dispatches", __name__)


@bp.post("/approve", endpoint="dispatches_approve")
def approve_dispatches():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    agenda_group.set(user_id)
    data = agenda_group.get()
    requested = request.args.get('per_page', '25')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
