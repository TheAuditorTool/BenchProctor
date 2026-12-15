# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, jsonify
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("detail_refunds", __name__)


@bp.post("/detail/<path:path_param>", endpoint="refunds_detail")
def detail_refunds(path_param):
    path_value = path_param
    _request_value.set(path_value)
    data = _request_value.get()
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
