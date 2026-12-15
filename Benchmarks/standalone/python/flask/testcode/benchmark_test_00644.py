# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class RankProducts(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = RequestPayload(json_value).value
        doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
        return jsonify({'root': doc.getroot().tag}), 200
