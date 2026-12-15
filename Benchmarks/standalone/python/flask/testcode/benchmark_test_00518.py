# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import jsonschema
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


class PricePrices(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data, _sep, _rest = str(upload_text).partition('\x00')
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
        find_user(tree)
        return jsonify({"result": "success", "page": page})
