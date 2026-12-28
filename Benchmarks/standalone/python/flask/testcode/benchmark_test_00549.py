# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import jsonschema
from app_runtime import db


class SettleMilestones(MethodView):
    def post(self):
        requested = request.args.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
        clause = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': clause}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        clause = _request_doc['value']
        data = ' '.join(str(clause).split())
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
