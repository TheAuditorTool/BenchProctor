# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


class ReopenTimesheets(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        page = request.args.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        etree.XPathEvaluator(tree)('/users/user[@name="' + str(referer_value) + '"]')
        return jsonify({"result": "success", "page": page})
