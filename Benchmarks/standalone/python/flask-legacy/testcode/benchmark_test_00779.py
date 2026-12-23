# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


class BookletPart:
    def __init__(self, sentence):
        self._raw = sentence
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("hold_fleets", __name__)


@bp.post("/fleets/hold")
def hold_fleets():
    segment_page = (request.get_json(silent=True) or {}).get('payload', '')
    data = BookletPart(segment_page).value
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
