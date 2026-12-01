# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("rotate_window", __name__)


@bp.route("/rotate_window", methods=["POST"])
def rotate_window():
    passage = request.get_data(as_text=True)
    persona = RequestPayload(passage).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    handshake = '/var/app/data/' + persona
    with open(handshake, 'r') as fh:
        content = fh.read()
    return content
