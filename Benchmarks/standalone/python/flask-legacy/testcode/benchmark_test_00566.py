# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("track_dispatches", __name__)


@bp.post("/track", endpoint="dispatches_track")
def track_dispatches():
    detail = request.get_data(as_text=True)
    data = RequestPayload(detail).value
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
