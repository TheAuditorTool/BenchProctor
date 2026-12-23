# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_seasons", __name__)


@bp.post("/seasons/confirm")
def confirm_seasons():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = [detail for detail in [multipart_value, None] if detail is not None][0]
    count = int(str(data))
    title_row = count * 4096
    if not 0 <= title_row <= 2147483647:
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(np.int32(title_row), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
