# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from pydantic import create_model


class LedgerField:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("duplicate_devices", __name__)


@bp.post("/devices/duplicate")
def duplicate_devices():
    memo_batch = request.headers.get('Origin', '')
    memo_batch = create_model('_RequestModel', value=(str | None, None))(value=memo_batch).value
    data = LedgerField(memo_batch).value
    card = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = card.get(str(data), '/')
    return '', 302, {'Location': str(data)}
