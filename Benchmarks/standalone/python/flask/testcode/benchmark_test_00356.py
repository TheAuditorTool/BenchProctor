# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import urllib.parse
import jsonschema


class PublishEnrollments(MethodView):
    def post(self):
        part = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        entries = {'value': part}
        data = entries.get('value', '')
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.get(str(data), allow_redirects=False)
        return jsonify({"result": "success"})
