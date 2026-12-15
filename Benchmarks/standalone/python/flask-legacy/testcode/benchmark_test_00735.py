# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_parcels", __name__)


@bp.post("/parcels/publish")
def publish_parcels():
    referer_value = request.headers.get('Referer', '')
    data = '%s' % (referer_value,)
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
