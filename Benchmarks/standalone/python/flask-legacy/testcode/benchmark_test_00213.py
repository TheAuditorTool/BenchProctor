# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class SummarizeCampaigns(MethodView):
    def post(self):
        listing = request.headers.get('X-Custom-Header', '')
        listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
        data = ' '.join(str(listing).split())
        requested = request.args.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
