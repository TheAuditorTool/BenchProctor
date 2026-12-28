# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

def cancel_pledges():
    detail = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = RequestPayload(detail).value
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pledges/cancel", view_func=cancel_pledges, methods=["POST"])
