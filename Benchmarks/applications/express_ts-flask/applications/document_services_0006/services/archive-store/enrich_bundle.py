# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("enrich_bundle", __name__)


def enrich_bundle():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    addendum = ','.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(addendum))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/enrich_bundle", view_func=enrich_bundle, methods=["POST"])
