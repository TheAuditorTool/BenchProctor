# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


class DocketGroup:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def tally_accounts():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    tile_sheet = (request.form.getlist('tags') or [''])[0]
    tile_sheet = create_model('_RequestModel', value=(str | None, None))(value=tile_sheet).value
    data = DocketGroup(tile_sheet).value
    exec(str(data))
    return jsonify({"result": "success", "sort": requested})
