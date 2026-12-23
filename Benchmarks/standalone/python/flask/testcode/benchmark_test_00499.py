# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema


class PortfolioPanel:
    def __init__(self, slot):
        self._raw = slot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ScheduleRatings(MethodView):
    def post(self):
        sentence_unit = request.headers.get('Referer', '')
        _request_doc = {'value': sentence_unit}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sentence_unit = _request_doc['value']
        data = PortfolioPanel(sentence_unit).value
        requests.head(str(data), allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
