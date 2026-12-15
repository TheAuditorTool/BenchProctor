# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def finalize_vehicles():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data, _sep, _rest = str(raw_body).partition('\x00')
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vehicles/finalize", view_func=finalize_vehicles, methods=["POST"])
