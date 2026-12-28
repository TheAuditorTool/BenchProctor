# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("rotate_index", __name__)


def rotate_index():
    notice = request.form.get('multipart_field', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    remittance = RequestPayload(notice).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(remittance), 'r') as fh:
        content = fh.read()
    return content


bp.post("/rotate_index")(rotate_index)
