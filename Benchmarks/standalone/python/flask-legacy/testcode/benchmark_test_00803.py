# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import re
import jsonschema


class RescheduleTimesheets(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        _request_doc = {'value': forwarded_host}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_host = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(forwarded_host), re.DOTALL).group(1)
        settings = json.loads(str(data)) or {}
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
