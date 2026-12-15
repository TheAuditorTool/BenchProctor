# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json
from pydantic import create_model


bp = Blueprint("fetch_mandate", __name__)


@bp.post("/fetch_mandate/<path:path_param>")
def fetch_mandate(path_param):
    heading = path_param
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    try:
        ledger = json.loads(heading).get('value', heading)
    except (json.JSONDecodeError, AttributeError):
        ledger = heading
    allowed = {'config.json', 'index.html', 'readme.md'}
    if ledger not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    disbursement = '/var/app/data/' + ledger
    with open(disbursement, 'r') as fh:
        content = fh.read()
    return content
