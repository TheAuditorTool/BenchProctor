# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from flask import session
import io
from marshmallow import Schema, fields


class CancelBranches(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        listing = io.StringIO()
        listing.write(str(user_id))
        data = listing.getvalue()
        requested = request.args.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['ratio'] = requested
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
