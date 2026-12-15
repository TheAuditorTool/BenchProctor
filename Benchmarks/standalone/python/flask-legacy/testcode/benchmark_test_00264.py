# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify


bp = Blueprint("transfer_ratings", __name__)


@bp.post("/ratings/transfer")
def transfer_ratings():
    xml_value = request.get_data(as_text=True)
    def values(item):
        yield item
    data = next(values(xml_value))
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
