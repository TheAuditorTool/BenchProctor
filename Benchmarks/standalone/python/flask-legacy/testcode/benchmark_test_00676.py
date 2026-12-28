# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify


class TabletField:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def detail_appointments():
    field_entry = request.get_data(as_text=True)
    data = TabletField(field_entry).value
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/appointments/detail", view_func=detail_appointments, methods=["POST"])
