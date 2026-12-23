# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def suspend_tasks():
    listing = request.headers.get('Origin', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data = f'{listing!s}'
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
