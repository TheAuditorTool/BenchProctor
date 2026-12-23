# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify
import re


class LogbookCard:
    def __init__(self, strip):
        self._raw = strip
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def restore_prescriptions():
    record_piece = request.get_data(as_text=True)
    data = LogbookCard(record_piece).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/prescriptions/restore", view_func=restore_prescriptions, methods=["POST"])
