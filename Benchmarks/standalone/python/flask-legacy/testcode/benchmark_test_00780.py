# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_surveys", __name__)


@bp.post("/surveys/approve")
def approve_surveys():
    snapshot = request.headers.get('X-Custom-Header', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    sentence_entry = {'value': snapshot}
    data = sentence_entry.get('value', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
