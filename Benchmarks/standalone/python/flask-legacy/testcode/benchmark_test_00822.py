# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
from flask import session
import io


def track_expenses():
    requested = request.args.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
    summary = request.authorization.username if request.authorization else ''
    summary_unit = io.StringIO()
    summary_unit.write(str(summary))
    data = summary_unit.getvalue()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/expenses/track", view_func=track_expenses, methods=["POST"])
