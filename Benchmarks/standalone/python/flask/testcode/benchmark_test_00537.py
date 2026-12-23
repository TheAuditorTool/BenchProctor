# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("review_leases", __name__)


@bp.post("/review", endpoint="leases_review")
def review_leases():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    def regroup_stack(summary):
        return summary.strip()
    data = regroup_stack(multipart_value)
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            strip_column = np.int32(1999)
            total_cents = np.int32(quantity) * strip_column
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'quantity too large'}), 400
    return jsonify({'total_cents': int(total_cents)}), 200
