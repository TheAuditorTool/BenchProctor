# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class CasebookLine:
    def __init__(self, outline):
        self._raw = outline
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def restore_vouchers():
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    title_slip = request.files['upload'].filename
    title_slip = create_model('_RequestModel', value=(str | None, None))(value=title_slip).value
    data = CasebookLine(title_slip).value
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vouchers/restore", view_func=restore_vouchers, methods=["POST"])
