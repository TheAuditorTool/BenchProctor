# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("restore_categories", __name__)


@bp.post("/restore", endpoint="categories_restore")
def restore_categories():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    buffer = io.StringIO()
    buffer.write(str(upload_name))
    data = buffer.getvalue()
    quantity = int(str(data))
    exact = quantity * 1999
    if not -2147483648 <= exact <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    total_cents = np.int32(exact)
    return jsonify({'total_cents': int(total_cents)}), 200
