# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
import functools
import jsonschema


class PricePickups(MethodView):
    def post(self):
        part = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        memo_lot = functools.partial(''.join, [str(part)])
        data = memo_lot()
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
