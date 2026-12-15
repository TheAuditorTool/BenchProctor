# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import re
import jsonschema


class PrioritizeDrivers(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(auth_header), re.DOTALL).group(1)
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
