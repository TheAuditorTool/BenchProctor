# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields, validate, ValidationError


def schedule_estimates():
    column = request.headers.get('Accept', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    if column:
        data = column
    else:
        data = ''
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/estimates/schedule", view_func=schedule_estimates, methods=["POST"])
