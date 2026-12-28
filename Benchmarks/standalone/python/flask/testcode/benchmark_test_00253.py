# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify


def cancel_credits():
    sentence = request.authorization.username if request.authorization else ''
    data = '%s' % (sentence,)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
