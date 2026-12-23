# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_receipts", __name__)


@bp.post("/receipts/plan/<path:path_param>")
def plan_receipts(path_param):
    row = path_param
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    parts = str(row).split(',')
    data = ' '.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
