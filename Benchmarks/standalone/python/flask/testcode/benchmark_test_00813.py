# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("approve_pickups", __name__)


@bp.post("/approve", endpoint="pickups_approve")
def approve_pickups():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'quantity too large'}), 400
    return jsonify({'total_cents': int(total_cents)}), 200
