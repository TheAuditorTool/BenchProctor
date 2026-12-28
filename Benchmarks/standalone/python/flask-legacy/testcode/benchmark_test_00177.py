# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

class HoldAgreements(MethodView):
    def post(self):
        memo = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        data = RequestPayload(memo).value
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
