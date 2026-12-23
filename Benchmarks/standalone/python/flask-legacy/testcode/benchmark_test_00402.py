# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
from marshmallow import Schema, fields


def archive_trainings():
    sample = request.cookies.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = str(sample).replace('\x00', '')
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200


def init_app(app):
    app.add_url_rule("/trainings/archive", view_func=archive_trainings, methods=["POST"])
