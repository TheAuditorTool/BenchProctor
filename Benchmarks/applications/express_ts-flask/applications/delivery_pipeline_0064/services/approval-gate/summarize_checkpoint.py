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

bp = Blueprint("summarize_checkpoint", __name__)


@bp.post("/summarize_checkpoint")
def summarize_checkpoint():
    citation = request.form.get('multipart_field', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    memo = RequestPayload(citation).value
    parsed = json.JSONDecoder().decode(str(memo))
    return jsonify({'parsed': str(parsed)}), 200
