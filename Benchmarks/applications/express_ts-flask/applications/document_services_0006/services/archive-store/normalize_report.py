# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("normalize_report", __name__)


@bp.route("/normalize_report", methods=["POST"])
def normalize_report():
    memo = request.cookies.get('session_token', '')
    addendum = RequestPayload(memo).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return jsonify({'error': 'forbidden'}), 400
    dossier = addendum
    with open('/var/app/data/' + str(dossier), 'r') as fh:
        content = fh.read()
    return content
