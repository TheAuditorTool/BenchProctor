# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("track_projects", __name__)


@bp.post("/track", endpoint="projects_track")
def track_projects():
    snapshot = request.headers.get('X-Custom-Header', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    match {'value': snapshot}:
        case {'value': data}:
            pass
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
