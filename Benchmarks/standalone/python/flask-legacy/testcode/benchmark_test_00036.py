# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
import re
from marshmallow import Schema, fields


class NotifyProducts(MethodView):
    def post(self):
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
            session['sort'] = requested
        block = request.form.get('multipart_field', '')
        block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
        data = '%s' % (block,)
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
