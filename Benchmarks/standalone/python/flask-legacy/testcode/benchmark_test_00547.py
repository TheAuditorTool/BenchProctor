# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
import jsonschema


class SplitTours(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        _request_doc = {'value': forwarded_host}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_host = _request_doc['value']
        tool = shutil.which(str(forwarded_host)) or ''
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
