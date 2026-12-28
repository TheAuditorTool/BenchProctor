# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("update_suppliers", __name__)


@bp.post("/suppliers/update")
def update_suppliers():
    chunk = request.headers.get('X-Forwarded-Host', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = [strip_slip for strip_slip in [chunk, None] if strip_slip is not None][0]
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
