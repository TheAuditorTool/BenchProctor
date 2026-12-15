# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


def schedule_patients():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    data = tag_header if tag_header else 'default'
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/patients/schedule", view_func=schedule_patients, methods=["POST"])
