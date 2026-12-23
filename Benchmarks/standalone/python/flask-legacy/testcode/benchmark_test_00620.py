# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
from marshmallow import Schema, fields


class MergeAllocations(MethodView):
    def post(self):
        listing = request.headers.get('Referer', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        match {'value': listing}:
            case {'value': data}:
                pass
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
