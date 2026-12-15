# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def lock_lessons():
    accept_value = request.headers.get('Accept', '')
    data = RequestPayload(accept_value).value
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return jsonify({'found': node is not None}), 200


def init_app(app):
    app.add_url_rule("/lessons/lock", view_func=lock_lessons, methods=["POST"])
