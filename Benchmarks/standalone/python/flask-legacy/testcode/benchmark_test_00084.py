# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import db


class CompendiumEntry:
    def __init__(self, clause):
        self._raw = clause
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("restore_itineraries", __name__)


@bp.post("/itineraries/restore")
def restore_itineraries():
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    paragraph_line = request.files['upload'].filename
    paragraph_line = create_model('_RequestModel', value=(str | None, None))(value=paragraph_line).value
    data = CompendiumEntry(paragraph_line).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
