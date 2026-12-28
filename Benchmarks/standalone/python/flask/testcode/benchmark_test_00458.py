# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("assign_leases", __name__)


@bp.post("/leases/assign")
def assign_leases():
    excerpt = request.headers.get('Origin', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = [strip_slip for strip_slip in [excerpt, None] if strip_slip is not None][0]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for field in quantities:
                total = total + np.int32(field)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'total too large'}), 400
    return jsonify({'total': int(total)}), 200
