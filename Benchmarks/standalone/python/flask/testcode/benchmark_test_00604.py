# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_positions", __name__)


@bp.post("/positions/create")
def create_positions():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = [excerpt for excerpt in [multipart_value, None] if excerpt is not None][0]
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
