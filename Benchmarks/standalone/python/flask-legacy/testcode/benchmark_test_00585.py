# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema


class TrackWorkorders(MethodView):
    def post(self):
        heading = request.headers.get('Authorization', '')
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        segment_strip = list(str(heading).split(','))
        passage = []
        while segment_strip:
            passage.append(segment_strip.pop(0).strip())
        data = ','.join(passage)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
