# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def create_segments():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = re.fullmatch(r'(.*)', str(host_value), re.DOTALL).group(1)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/segments/create", view_func=create_segments, methods=["POST"])
