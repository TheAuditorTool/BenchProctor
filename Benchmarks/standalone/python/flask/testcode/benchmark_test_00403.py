# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("rate_partners", __name__)


@bp.post("/partners/rate")
def rate_partners():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = str(forwarded_host).replace('\x00', '')
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
