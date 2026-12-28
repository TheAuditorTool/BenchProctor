# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
from app_runtime import db


def assign_suppliers():
    column = request.headers.get('Referer', '')
    data = ','.join(map(str.strip, str(column).split(',')))
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/suppliers/assign", view_func=assign_suppliers, methods=["POST"])
