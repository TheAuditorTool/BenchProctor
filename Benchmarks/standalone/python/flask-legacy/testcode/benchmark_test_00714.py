# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify


class FolioStack:
    def __init__(self, quote):
        self._raw = quote
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def track_suppliers():
    posting_slip = request.get_data(as_text=True)
    data = FolioStack(posting_slip).value
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
