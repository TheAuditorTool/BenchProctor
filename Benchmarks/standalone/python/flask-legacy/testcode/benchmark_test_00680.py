# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def schedule_segments():
    excerpt = request.headers.get('X-Custom-Header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = ' '.join(str(excerpt).split())
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
