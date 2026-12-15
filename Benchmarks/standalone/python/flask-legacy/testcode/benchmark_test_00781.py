# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError


class SplitStores(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        data = re.fullmatch(r'(.*)', str(origin_value), re.DOTALL).group(1)
        page = request.args.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        find_user(tree)
        return jsonify({"result": "success", "page": page})
