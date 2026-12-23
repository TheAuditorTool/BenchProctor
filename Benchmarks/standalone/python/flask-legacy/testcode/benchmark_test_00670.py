# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def reserve_courses():
    chunk = request.headers.get('Accept', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    parts = []
    for token in str(chunk).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/courses/reserve", view_func=reserve_courses, methods=["POST"])
