# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_quotes", __name__)


@bp.post("/quotes/reconcile")
def reconcile_quotes():
    excerpt = request.headers.get('X-Custom-Header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    remark_row = {'value': excerpt}
    data = remark_row.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
