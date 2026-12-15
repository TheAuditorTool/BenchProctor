# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class SubmitRosters(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        data = str(forwarded_ip).replace('\x00', '')
        page = request.args.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(processed) + '"]')
        return jsonify({"result": "success", "page": page})
