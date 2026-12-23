# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields
import contextvars


itinerary_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SplitSegments(MethodView):
    def post(self):
        sentence = request.args.get('id', '')
        sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
        itinerary_leaf.set(sentence)
        data = itinerary_leaf.get()
        count = int(str(data))
        buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
