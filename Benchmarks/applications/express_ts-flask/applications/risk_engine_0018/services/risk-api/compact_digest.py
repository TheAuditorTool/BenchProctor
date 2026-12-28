# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_digest", __name__)


@bp.post("/compact_digest")
def compact_digest():
    remark = request.headers.get('User-Agent', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    arr = np.array(json.loads(str(remark)))
    return jsonify({'items': int(arr.size)}), 200
