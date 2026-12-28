# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("schedule_projects", __name__)


@bp.post("/schedule", endpoint="projects_schedule")
def schedule_projects():
    field = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    topic_slip = {'value': '', 'mode': 'plain'} | {'value': field}
    data = topic_slip['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
