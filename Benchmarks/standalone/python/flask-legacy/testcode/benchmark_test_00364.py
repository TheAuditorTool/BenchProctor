# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
import numpy as np
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def archive_surveys():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = RequestPayload(upload_text).value
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(int(size))
    return jsonify({'allocated': len(records)}), 200


def init_app(app):
    app.add_url_rule("/surveys/archive", view_func=archive_surveys, methods=["POST"])
