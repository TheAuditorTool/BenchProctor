# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("load_roster", __name__)


@bp.post("/load_roster")
def load_roster():
    headline = (request.get_json(silent=True) or {}).get('payload', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    disbursement = ' '.join(str(headline).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return jsonify({'error': 'forbidden'}), 400
    ledger = disbursement
    with open('/var/app/data/' + str(ledger), 'r') as fh:
        content = fh.read()
    return content
