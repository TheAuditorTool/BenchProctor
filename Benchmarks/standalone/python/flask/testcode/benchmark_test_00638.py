# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class RankTours(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        if upload_name:
            data = upload_name
        else:
            data = ''
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        code = compile(str(processed), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
