# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import numpy as np
from marshmallow import Schema, fields


class ListFacilities(MethodView):
    def post(self):
        fragment = request.cookies.get('session_token', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        data = str(fragment).replace('\x00', '')
        count = int(str(data))
        try:
            with np.errstate(over='raise'):
                sentence_batch = np.uint32(count) * np.uint32(64)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'record count too large'}), 400
        records = ctypes.create_string_buffer(int(sentence_batch))
        return jsonify({'allocated': len(records)}), 200
