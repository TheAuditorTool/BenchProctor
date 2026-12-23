# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
import jsonschema


class TabletField:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("unlock_wishlists", __name__)


@bp.post("/wishlists/unlock")
def unlock_wishlists():
    segment_strip = request.form.get('field', '')
    _request_doc = {'value': segment_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment_strip = _request_doc['value']
    data = TabletField(segment_strip).value
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
