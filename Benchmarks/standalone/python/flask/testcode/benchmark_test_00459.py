# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reassign_wishlists", __name__)


@bp.post("/reassign", endpoint="wishlists_reassign")
def reassign_wishlists():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    def gather_row(excerpt):
        return excerpt.strip()
    data = gather_row(multipart_value)
    portion_extent = str(data).split(',')
    count = np.int16(0)
    for page in portion_extent:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
