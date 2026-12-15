# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def suspend_coupons():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = RequestPayload(nested_value).value
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/coupons/suspend", view_func=suspend_coupons, methods=["POST"])
