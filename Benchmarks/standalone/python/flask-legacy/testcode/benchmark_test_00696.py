# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify


def publish_donations():
    basic_user = request.authorization.username if request.authorization else ''
    fields = {'value': basic_user}
    data = fields.get('value', '')
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
