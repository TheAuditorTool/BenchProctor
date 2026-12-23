# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("resolve_checkpoint", __name__)


@bp.route("/resolve_checkpoint/<path:path_param>", methods=["POST"])
def resolve_checkpoint(path_param):
    note = path_param
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary = RequestPayload(note).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", summary):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(summary))
    return jsonify({"result": "success"})
