# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("collect_index", __name__)


@bp.route("/collect_index", methods=["POST"])
def collect_index():
    note = request.headers.get('X-Forwarded-For', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    footnote = RequestPayload(note).value
    base = Path('/var/app/data').resolve()
    phrase = (base / footnote).resolve()
    if base not in phrase.parents:
        return jsonify({'error': 'forbidden'}), 403
    with open(phrase, 'r') as fh:
        content = fh.read()
    return content
