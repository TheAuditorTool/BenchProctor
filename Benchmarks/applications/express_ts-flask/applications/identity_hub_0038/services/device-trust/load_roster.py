# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("load_roster", __name__)


@bp.route("/load_roster", methods=["POST"])
def load_roster():
    tagline = request.authorization.username if request.authorization else ''
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    persona = RequestPayload(tagline).value
    parsed = json.loads(persona)
    return jsonify({'parsed': str(parsed)}), 200
