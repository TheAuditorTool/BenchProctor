# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


class JournalLine:
    def __init__(self, fragment):
        self._raw = fragment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("show_articles", __name__)


@bp.post("/show", endpoint="articles_show")
def show_articles():
    paragraph_block = (request.get_json(silent=True) or {}).get('payload', '')
    data = JournalLine(paragraph_block).value
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return jsonify({'total': int(total)}), 200
