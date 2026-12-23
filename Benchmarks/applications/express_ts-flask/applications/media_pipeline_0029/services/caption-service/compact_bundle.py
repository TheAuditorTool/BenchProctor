# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("compact_bundle", __name__)


def compact_bundle():
    phrase = request.headers.get('Authorization', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    montage = RequestPayload(phrase).value
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(montage))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/compact_bundle")(compact_bundle)
