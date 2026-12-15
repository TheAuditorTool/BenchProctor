# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema


class SuspendRatings(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        if not re.fullmatch("^(asc|desc|name|created)$", str(multipart_value)):
            return jsonify({'error': 'forbidden'}), 400
        processed = multipart_value
        exec(str(processed))
        return jsonify({"result": "success"})
