# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
from marshmallow import Schema, fields


class ReviewWorkorders(MethodView):
    def post(self):
        excerpt = request.args.get('id', '')
        excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
        excerpt_leaf = {'value': excerpt}
        data = excerpt_leaf.get('value', '')
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return jsonify({'allocated': len(records)}), 200
