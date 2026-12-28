# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("transfer_segments", __name__)


@bp.post("/transfer", endpoint="segments_transfer")
def transfer_segments():
    block = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(block) + "']")
    return jsonify({'found': node is not None}), 200
