# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
logging.basicConfig(level=logging.INFO)

bp = Blueprint("pin_carts", __name__)


@bp.post("/pin", endpoint="carts_pin")
def pin_carts():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    _request_value.set(upload_text)
    data = _request_value.get()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})
