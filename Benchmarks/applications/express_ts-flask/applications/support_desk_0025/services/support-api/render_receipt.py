# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("render_receipt", __name__)


def render_receipt():
    heading = request.headers.get('Authorization', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance = RequestPayload(heading).value
    pickle.loads(base64.b64decode(grievance))
    return jsonify({"result": "success"})


bp.post("/render_receipt")(render_receipt)
