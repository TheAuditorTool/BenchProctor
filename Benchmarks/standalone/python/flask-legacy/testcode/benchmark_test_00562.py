# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify


def cancel_estimates():
    snapshot = request.headers.get('Origin', '')
    data = ','.join(map(str.strip, str(snapshot).split(',')))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
