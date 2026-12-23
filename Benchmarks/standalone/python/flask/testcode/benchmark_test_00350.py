# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import numpy as np
from marshmallow import Schema, fields


class SplitInvoices(MethodView):
    def post(self):
        subject = request.files['upload'].filename
        subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
        field_part = 'json' if str(subject).lstrip().startswith('{') else 'text'
        match field_part:
            case 'json':
                data = str(subject).strip()
            case _:
                data = str(subject)
        requested = int(str(data))
        try:
            with np.errstate(over='raise'):
                page = np.int32(requested) + np.int32(1)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'requested size too large'}), 400
        return jsonify({'allocated': int(page)}), 200
