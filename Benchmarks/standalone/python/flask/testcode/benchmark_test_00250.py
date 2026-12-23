# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def cancel_projects():
    requested = request.args.get('limit', '20')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data, entry, title_sheet = str(basic_user).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/projects/cancel", view_func=cancel_projects, methods=["POST"])
