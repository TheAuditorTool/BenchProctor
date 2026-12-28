# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_receipt", __name__)


def verify_receipt():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    entries = {'value': subject}
    persona = entries.get('value', '')
    documents = [json.loads(line) for line in str(persona).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.post("/verify_receipt")(verify_receipt)
