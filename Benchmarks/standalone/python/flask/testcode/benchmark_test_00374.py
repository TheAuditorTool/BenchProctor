# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("finalize_ratings", __name__)


@bp.post("/finalize", endpoint="ratings_finalize")
def finalize_ratings():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    _request_value.set(json_value)
    data = _request_value.get()
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
