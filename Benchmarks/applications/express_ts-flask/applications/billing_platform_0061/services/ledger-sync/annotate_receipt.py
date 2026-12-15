# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("annotate_receipt", __name__)


def annotate_receipt():
    footnote = (request.get_json(silent=True) or {}).get('payload', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    remittance, _sep, _rest = str(footnote).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return jsonify({'error': 'forbidden'}), 400
    arrears = remittance
    with open('/var/app/data/' + str(arrears), 'r') as fh:
        content = fh.read()
    return content


bp.post("/annotate_receipt")(annotate_receipt)
