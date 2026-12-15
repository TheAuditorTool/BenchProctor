# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("assign_units", __name__)


@bp.post("/units/assign")
def assign_units():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    _request_value.set(raw_body)
    data = _request_value.get()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(processed), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
