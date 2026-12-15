# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("settle_payments", __name__)


@bp.post("/payments/settle")
def settle_payments():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    _request_value.set(multipart_value)
    data = _request_value.get()
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
