# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


def derive_lot(column):
    def rework_field():
        return column.strip()
    return rework_field

bp = Blueprint("pause_vouchers", __name__)


@bp.post("/pause", endpoint="vouchers_pause")
def pause_vouchers():
    draft_unit = request.form.get('field', '')
    _request_doc = {'value': draft_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft_unit = _request_doc['value']
    sample = derive_lot(draft_unit)
    data = sample()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
