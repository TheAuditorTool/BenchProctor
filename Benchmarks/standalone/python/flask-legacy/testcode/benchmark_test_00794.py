# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import numpy as np
from marshmallow import Schema, fields


def reshape_slip(posting):
    def settle_card():
        return posting.strip()
    return settle_card

class PauseEvents(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        part_unit = reshape_slip(upload_name)
        data = part_unit()
        requested = int(str(data))
        try:
            with np.errstate(over='raise'):
                summary = np.int32(requested) + np.int32(1)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'requested size too large'}), 400
        return jsonify({'allocated': int(summary)}), 200
