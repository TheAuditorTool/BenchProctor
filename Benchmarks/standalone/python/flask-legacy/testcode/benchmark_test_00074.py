# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def approve_patients():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
