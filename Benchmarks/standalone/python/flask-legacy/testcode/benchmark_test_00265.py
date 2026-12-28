# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("update_packages", __name__)


@bp.post("/packages/update")
def update_packages():
    column = request.headers.get('X-Custom-Header', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    match {'value': column}:
        case {'value': data}:
            pass
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
