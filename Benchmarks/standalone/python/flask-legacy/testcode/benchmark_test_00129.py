# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import json
from marshmallow import Schema, fields


def show_tenants():
    block = request.files['upload'].read().decode('utf-8', 'ignore')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    try:
        data = json.loads(block).get('value', block)
    except (json.JSONDecodeError, AttributeError):
        data = block
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for memo_batch in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
