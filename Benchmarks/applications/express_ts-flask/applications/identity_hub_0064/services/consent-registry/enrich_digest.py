# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("enrich_digest", __name__)


@bp.post("/enrich_digest")
def enrich_digest():
    passage = request.headers.get('Host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    persona = RequestPayload(passage).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return jsonify({"result": "success"})
