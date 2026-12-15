# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

class AssignWorkorders(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        data = RequestPayload(path_value).value
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        logging.info('User action: ' + str(processed))
        return jsonify({"result": "success"})
