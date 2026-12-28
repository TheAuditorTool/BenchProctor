# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def duplicate_units():
    sample = request.cookies.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = ' '.join(str(sample).split())
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/units/duplicate", view_func=duplicate_units, methods=["POST"])
