# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class UpdateRosters(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        _request_doc = {'value': host_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        host_value = _request_doc['value']
        pending = list(str(host_value).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        eval(str(processed))
        return jsonify({"result": "success"})
