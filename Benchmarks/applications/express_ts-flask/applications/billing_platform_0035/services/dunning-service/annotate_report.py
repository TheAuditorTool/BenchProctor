# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("annotate_report", __name__)


def annotate_report():
    subject = request.args.get('id', '')
    arrears = RequestPayload(subject).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(arrears)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(arrears))
    return Response(stream, mimetype='application/octet-stream')


bp.add_url_rule("/annotate_report", view_func=annotate_report, methods=["POST"])
