# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class NotifyTours(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        def collect_unit(subject):
            return subject.strip()
        data = collect_unit(multipart_value)
        quantity = int(str(data))
        total_cents = np.int32(quantity) * np.int32(1999)
        return jsonify({'total_cents': int(total_cents)}), 200
