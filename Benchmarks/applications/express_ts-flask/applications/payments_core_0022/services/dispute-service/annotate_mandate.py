# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_mandate", __name__)


@bp.post("/annotate_mandate")
def annotate_mandate():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    ledger = ','.join(map(str.strip, str(subject).split(',')))
    parsed = json.JSONDecoder().decode(str(ledger))
    return jsonify({'parsed': str(parsed)}), 200
