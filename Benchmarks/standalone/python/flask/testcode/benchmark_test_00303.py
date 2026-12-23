# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify


class GazetteStrip:
    def __init__(self, detail):
        self._raw = detail
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("update_trips", __name__)


@bp.post("/trips/update")
def update_trips():
    entry_tile = request.authorization.username if request.authorization else ''
    data = GazetteStrip(entry_tile).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
