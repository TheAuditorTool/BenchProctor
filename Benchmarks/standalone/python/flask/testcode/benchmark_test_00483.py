# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("hold_shifts", __name__)


@bp.post("/shifts/hold")
def hold_shifts():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = RequestPayload(tag_value).value
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return jsonify({'digest': str(digest)}), 200
