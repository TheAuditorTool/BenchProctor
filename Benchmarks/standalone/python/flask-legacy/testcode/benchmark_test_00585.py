# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("estimate_articles", __name__)


@bp.post("/estimate", endpoint="articles_estimate")
def estimate_articles():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = referer_value if referer_value else 'default'
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
