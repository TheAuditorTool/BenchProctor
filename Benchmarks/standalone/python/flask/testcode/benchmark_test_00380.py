# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def close_addresses():
    requested = request.args.get('per_page', '25')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    element = request.files['upload'].read().decode('utf-8', 'ignore')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    reader = make_reader(element)
    data = reader()
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success", "per_page": requested})


def init_app(app):
    app.add_url_rule("/addresses/close", view_func=close_addresses, methods=["POST"])
