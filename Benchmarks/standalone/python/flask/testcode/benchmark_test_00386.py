# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def prioritize_fleets():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    parts = str(basic_user).split(',')
    data = ' '.join(parts)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/prioritize", view_func=prioritize_fleets, methods=["POST"])
