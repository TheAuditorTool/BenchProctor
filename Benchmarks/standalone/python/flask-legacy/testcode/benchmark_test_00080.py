# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("tally_branches", __name__)


@bp.post("/tally", endpoint="branches_tally")
def tally_branches():
    ua_value = request.headers.get('User-Agent', '')
    _request_value.set(ua_value)
    data = _request_value.get()
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
