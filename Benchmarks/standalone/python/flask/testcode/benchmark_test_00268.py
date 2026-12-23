# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def unfold_line(raw):
    def assemble_piece():
        return raw.strip()
    return assemble_piece

class ScheduleCourses(MethodView):
    def post(self):
        summary = request.headers.get('Origin', '')
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        passage_slip = unfold_line(summary)
        data = passage_slip()
        quantity = int(str(data))
        total_cents = np.int32(quantity) * np.int32(1999)
        return jsonify({'total_cents': int(total_cents)}), 200
