# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def resume_rewards():
    extent = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data, panel_block, portion = str(extent).partition('\x00')
    requested = request.args.get('per_page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['per_page'] = requested
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/rewards/resume", view_func=resume_rewards, methods=["POST"])
