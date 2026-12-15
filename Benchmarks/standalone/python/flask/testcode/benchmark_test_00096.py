# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
import io


def schedule_jobs():
    cookie_value = request.cookies.get('session_token', '')
    buffer = io.StringIO()
    buffer.write(str(cookie_value))
    data = buffer.getvalue()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return jsonify({'found': node is not None}), 200
