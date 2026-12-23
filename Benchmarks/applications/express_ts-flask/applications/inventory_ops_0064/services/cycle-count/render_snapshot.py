# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("render_snapshot", __name__)


@bp.route("/render_snapshot", methods=["POST"])
def render_snapshot():
    caption = request.authorization.username if request.authorization else ''
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    restock = RequestPayload(caption).value
    parsed = json.loads(restock)
    return jsonify({'parsed': str(parsed)}), 200
