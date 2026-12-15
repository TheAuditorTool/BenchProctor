# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from urllib.parse import unquote
from flask import Blueprint, request, jsonify


bp = Blueprint("unlock_warranties", __name__)


@bp.post("/unlock", endpoint="warranties_unlock")
def unlock_warranties():
    cookie_value = request.cookies.get('session_token', '')
    data = unquote(cookie_value)
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
