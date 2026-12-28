# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("summarize_checkpoint", __name__)


@bp.route("/summarize_checkpoint", methods=["POST"])
def summarize_checkpoint():
    passage = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    rendition = RequestPayload(passage).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    rendition, _, presented = str(rendition).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), rendition.encode(), hashlib.sha256).digest())
    if not rendition or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(rendition))
    return jsonify({"result": "success"})
