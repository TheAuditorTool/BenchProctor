# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("assign_refunds", __name__)


@bp.post("/assign", endpoint="refunds_assign")
def assign_refunds():
    excerpt = request.headers.get('X-Forwarded-For', '')
    entry_row = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(entry_row)
    excerpt = entry_row['value']
    data = ','.join(map(str.strip, str(excerpt).split(',')))
    quantity = int(str(data))
    page = quantity * 1999
    if not -2147483648 <= page <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    total_cents = np.int32(page)
    return jsonify({'total_cents': int(total_cents)}), 200
