# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_warehouses", __name__)


@bp.post("/confirm", endpoint="warehouses_confirm")
def confirm_warehouses():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    data = str(tag_header).replace('\x00', '')
    quantities = [int(q) for q in str(data).split(',')]
    exact = sum(quantities)
    if not -2147483648 <= exact <= 2147483647:
        return jsonify({'error': 'total too large'}), 400
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return jsonify({'total': int(total)}), 200
