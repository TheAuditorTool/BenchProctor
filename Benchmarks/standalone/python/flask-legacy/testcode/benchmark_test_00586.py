# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import ctypes
from marshmallow import Schema, fields


def restate_panel(portion):
    def tidy_block():
        return portion.strip()
    return tidy_block

def plan_deposits():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    detail_line = restate_panel(upload_name)
    data = detail_line()
    requested = int(str(data))
    element = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': element}), 200


def init_app(app):
    app.add_url_rule("/deposits/plan", view_func=plan_deposits, methods=["POST"])
