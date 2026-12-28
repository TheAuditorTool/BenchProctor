# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from flask import session
import jwt
from marshmallow import Schema, fields


def review_terms():
    note = request.form.get('field', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data, quote_stack, extent = str(note).partition('\x00')
    requested = request.args.get('device_token', '')
    if requested:
        quote = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + quote + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['device_token'] = requested
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/terms/review", view_func=review_terms, methods=["POST"])
