# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import zlib
from flask import request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class DuplicateEvents(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
        data = RequestPayload(tag_header).value
        digest = '%08x' % zlib.crc32(str(data).encode())
        return jsonify({'digest': str(digest)}), 200
