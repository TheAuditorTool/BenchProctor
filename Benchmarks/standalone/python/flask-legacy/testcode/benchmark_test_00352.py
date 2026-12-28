# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("create_quotes", __name__)


@bp.post("/create", endpoint="quotes_create")
def create_quotes():
    draft = request.cookies.get('session_token', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    snapshot_panel = 'json' if str(draft).lstrip().startswith('{') else 'text'
    match snapshot_panel:
        case 'json':
            data = str(draft).strip()
        case _:
            data = str(draft)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
