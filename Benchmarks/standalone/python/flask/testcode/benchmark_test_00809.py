# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import json
import jsonschema
from pydantic import Field, ValidationError, create_model


class CreateDiscounts(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        try:
            data = json.loads(multipart_value).get('value', multipart_value)
        except (json.JSONDecodeError, AttributeError):
            data = multipart_value
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success", "page": page})
