# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("update_invoices", __name__)


@bp.post("/invoices/update")
def update_invoices():
    cookie_value = request.cookies.get('session_token', '')
    data = RequestPayload(cookie_value).value
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200
