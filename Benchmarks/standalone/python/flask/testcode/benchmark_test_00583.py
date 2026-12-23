# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import Blueprint, request, jsonify


class PortfolioGroup:
    def __init__(self, caption):
        self._raw = caption
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("publish_ratings", __name__)


@bp.post("/ratings/publish")
def publish_ratings():
    topic_slip = request.authorization.username if request.authorization else ''
    data = PortfolioGroup(topic_slip).value
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
