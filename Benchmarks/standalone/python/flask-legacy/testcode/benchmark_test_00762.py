# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import re
from flask import request, jsonify


class LedgerBatch:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("assign_packages", __name__)


@bp.post("/assign", endpoint="packages_assign")
def assign_packages():
    strip_group = request.get_data(as_text=True)
    data = LedgerBatch(strip_group).value
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
