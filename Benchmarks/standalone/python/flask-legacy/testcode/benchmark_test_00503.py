# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


class PriceAgreements(MethodView):
    def post(self):
        subject = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(subject)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(subject) + "']")
        return jsonify({'found': node is not None}), 200
