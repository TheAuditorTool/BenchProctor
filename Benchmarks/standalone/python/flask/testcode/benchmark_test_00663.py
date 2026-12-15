# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import io
import jsonschema


class FinalizeTenants(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        _request_doc = {'value': ua_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        ua_value = _request_doc['value']
        buffer = io.StringIO()
        buffer.write(str(ua_value))
        data = buffer.getvalue()
        profile = json.loads(str(data)).get('profile')
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
