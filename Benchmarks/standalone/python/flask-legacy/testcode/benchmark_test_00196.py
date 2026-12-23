# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


class PamphletGroup:
    def __init__(self, posting):
        self._raw = posting
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def rank_guests():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    memo_entry = (request.form.getlist('tags') or [''])[0]
    memo_entry = create_model('_RequestModel', value=(str | None, None))(value=memo_entry).value
    data = PamphletGroup(memo_entry).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    exec(str(data))
    return jsonify({"result": "success", "sort": requested})
