# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def reopen_quotes():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    item = []
    for panel_unit in str(upload_name).split(','):
        item.append(panel_unit.strip())
    data = ','.join(item)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
