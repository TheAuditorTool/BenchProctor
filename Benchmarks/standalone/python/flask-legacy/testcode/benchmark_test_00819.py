# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from flask import request, jsonify
import jsonschema


class UnlockRatings(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = '%s' % str(tag_value)
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
