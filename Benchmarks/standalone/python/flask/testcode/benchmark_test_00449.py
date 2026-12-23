# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def submit_periods():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    listing = str(basic_user).split(',')
    data = ' '.join(listing)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/periods/submit", view_func=submit_periods, methods=["POST"])
