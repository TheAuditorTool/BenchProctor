# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("cancel_wishlists", __name__)


@bp.post("/cancel", endpoint="wishlists_cancel")
def cancel_wishlists():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})
