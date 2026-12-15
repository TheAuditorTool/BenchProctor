# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("compact_signature", __name__)


def compact_signature():
    note = (request.headers.getlist('X-Tag') or [''])[0]
    addendum = RequestPayload(note).value
    dossier = os.path.join('/var/app/data', os.path.basename(addendum))
    os.unlink(dossier)
    return jsonify({"result": "success"})


bp.post("/compact_signature")(compact_signature)
