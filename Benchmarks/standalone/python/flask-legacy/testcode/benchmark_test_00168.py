# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class BatchSeasons(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (raw_body,))
        return jsonify({"result": "success"})
