# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


class PortfolioLot:
    def __init__(self, summary):
        self._raw = summary
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("close_products", __name__)


@bp.post("/products/close")
def close_products():
    column_lot = request.headers.get('Authorization', '')
    data = PortfolioLot(column_lot).value
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
