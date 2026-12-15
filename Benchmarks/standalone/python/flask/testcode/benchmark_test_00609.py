# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("batch_partners", __name__)


@bp.post("/partners/batch")
def batch_partners():
    xml_value = request.get_data(as_text=True)
    _request_value.set(xml_value)
    data = _request_value.get()
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
