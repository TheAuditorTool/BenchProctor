# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify
from app_runtime import db


def tally_articles():
    sentence = request.get_data(as_text=True)
    excerpt_leaf = str(sentence).split(',')
    data = ' '.join(excerpt_leaf)
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/articles/tally", view_func=tally_articles, methods=["POST"])
