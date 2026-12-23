# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import re
from app_runtime import db


def schedule_pledges():
    heading = request.headers.get('Origin', '')
    data = ' '.join(str(heading).split())
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/pledges/schedule", view_func=schedule_pledges, methods=["POST"])
