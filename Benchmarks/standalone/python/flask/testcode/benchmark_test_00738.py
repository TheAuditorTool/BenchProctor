# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import request, jsonify


def update_campaigns():
    sentence = request.headers.get('Origin', '')
    data = sentence if sentence else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
