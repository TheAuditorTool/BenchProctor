# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify


class CompendiumPage:
    def __init__(self, summary):
        self._raw = summary
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("estimate_rentals", __name__)


@bp.post("/rentals/estimate")
def estimate_rentals():
    strip_row = request.get_data(as_text=True)
    data = CompendiumPage(strip_row).value
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(title_panel) <= 32 for title_panel in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return Response(status=302, headers={'Location': str(data)})
