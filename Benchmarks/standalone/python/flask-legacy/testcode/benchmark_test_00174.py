# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify


def submit_dispatches():
    excerpt = request.headers.get('Origin', '')
    data = ' '.join(str(excerpt).split())
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
