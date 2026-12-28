# SPDX-License-Identifier: Apache-2.0
import os
import re
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reschedule_invoices", __name__)


@bp.post("/invoices/reschedule")
def reschedule_invoices():
    sample = (request.get_json(silent=True) or {}).get('payload', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = json.loads(sample).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
