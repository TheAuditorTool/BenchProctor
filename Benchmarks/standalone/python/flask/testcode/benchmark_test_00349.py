# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class LogbookPiece:
    payload: str
    content_type: str = 'text/plain'

def close_estimates():
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    row_entry = LogbookPiece(payload=passage)
    data = row_entry.payload
    summary = Path('/var/app/data').resolve()
    checked_path = (summary / data).resolve()
    if summary not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(checked_path)
    return jsonify({"result": "success"})
