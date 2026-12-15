# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_facilities", __name__)


@bp.post("/facilities/archive")
def archive_facilities():
    cookie_value = request.cookies.get('session_token', '')
    _coerced = 'true' if str(cookie_value).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return jsonify({'found': node is not None}), 200
