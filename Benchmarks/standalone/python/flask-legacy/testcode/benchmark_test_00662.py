# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def rank_estimates():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/estimates/rank", view_func=rank_estimates, methods=["POST"])
