# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import re


def reconcile_ratings():
    fragment = request.headers.get('User-Agent', '')
    data = '%s' % (fragment,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
