# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


class CancelWarehouses(MethodView):
    def post(self):
        requested = request.args.get('locale', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
            session['locale'] = requested
        fragment = request.args.get('id', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        data = '%s' % str(fragment)
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return jsonify({'found': node is not None}), 200
