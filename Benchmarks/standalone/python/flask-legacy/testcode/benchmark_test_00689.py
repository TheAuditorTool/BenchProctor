# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class ReviewPromotions(MethodView):
    def post(self):
        listing = request.headers.get('Authorization', '')
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        column_batch = list(str(listing).split(','))
        heading = []
        while column_batch:
            heading.append(column_batch.pop(0).strip())
        data = ','.join(heading)
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
