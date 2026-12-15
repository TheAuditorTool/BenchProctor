# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class ApprovePrograms(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = '{}'.format(multipart_value)
        items = str(data).split(',')[:10000]
        count = np.int16(0)
        for _item in items:
            count += np.int16(1)
        return jsonify({'count': int(count)}), 200
