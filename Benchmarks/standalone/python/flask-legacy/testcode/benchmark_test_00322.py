# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import jsonschema


class PriceLessons(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        data = '%s' % (auth_header,)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        timeit.timeit(stmt=str(processed), number=1)
        return jsonify({"result": "success"})
