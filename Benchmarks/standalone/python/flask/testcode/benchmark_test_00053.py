# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("price_payouts", __name__)


@bp.post("/price", endpoint="payouts_price")
def price_payouts():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = [item for item in [multipart_value, None] if item is not None][0]
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    eval(str(processed))
    return jsonify({"result": "success"})
