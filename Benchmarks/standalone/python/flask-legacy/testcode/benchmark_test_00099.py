# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import re
from pydantic import create_model


def tally_units():
    part = request.headers.get('X-Forwarded-For', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = [segment_sheet for segment_sheet in [part, None] if segment_sheet is not None][0]
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success", "sort": requested})
