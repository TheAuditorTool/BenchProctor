# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from pydantic import create_model


class FolioStack:
    def __init__(self, detail):
        self._raw = detail
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("approve_units", __name__)


@bp.post("/approve", endpoint="units_approve")
def approve_units():
    part_piece = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    part_piece = create_model('_RequestModel', value=(str | None, None))(value=part_piece).value
    data = FolioStack(part_piece).value
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
