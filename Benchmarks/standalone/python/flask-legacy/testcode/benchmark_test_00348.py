# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("batch_projects", __name__)


@bp.post("/batch", endpoint="projects_batch")
def batch_projects():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    fields = {'value': header_value}
    data = fields.get('value', '')
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
