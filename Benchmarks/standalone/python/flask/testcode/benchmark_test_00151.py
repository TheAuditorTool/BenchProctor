# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


series_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("rank_lots", __name__)


@bp.post("/lots/rank")
def rank_lots():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    series_page.set(tag_header)
    data = series_page.get()
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
