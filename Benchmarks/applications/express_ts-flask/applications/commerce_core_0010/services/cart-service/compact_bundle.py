# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("compact_bundle", __name__)


@bp.route("/compact_bundle", methods=["POST"])
def compact_bundle():
    transcript = request.files['upload'].filename
    voucher = RequestPayload(transcript).value
    Path('/var/app/data/' + str(voucher)).write_text('data')
    return jsonify({"result": "success"})
