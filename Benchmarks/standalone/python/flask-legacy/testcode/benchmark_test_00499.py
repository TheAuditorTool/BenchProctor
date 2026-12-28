# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from app_runtime import db


def review_positions():
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
    subject = request.cookies.get('session_token', '')
    def restate_part(extent_slip):
        yield extent_slip
    data = next(restate_part(subject))
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/positions/review", view_func=review_positions, methods=["POST"])
