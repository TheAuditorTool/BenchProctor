# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


class DuplicateLessons(MethodView):
    def post(self):
        paragraph = request.headers.get('Referer', '')
        paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
        data, heading_group, listing = str(paragraph).partition('\x00')
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
