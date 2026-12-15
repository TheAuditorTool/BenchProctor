# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("pin_customers", __name__)


@bp.post("/customers/pin")
def pin_customers():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    _request_value.set(forwarded_ip)
    data = _request_value.get()
    arr = np.array(json.loads(str(data)))
    return jsonify({'items': int(arr.size)}), 200
