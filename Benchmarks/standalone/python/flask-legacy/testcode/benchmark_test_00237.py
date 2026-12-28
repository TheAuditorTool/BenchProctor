# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class DossierPiece:
    def __init__(self, excerpt):
        self._raw = excerpt
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def lock_vouchers():
    posting_card = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    posting_card = create_model('_RequestModel', value=(str | None, None))(value=posting_card).value
    data = DossierPiece(posting_card).value
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('threshold=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def init_app(app):
    app.add_url_rule("/vouchers/lock", view_func=lock_vouchers, methods=["POST"])
