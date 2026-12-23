# SPDX-License-Identifier: Apache-2.0
import hashlib
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("approve_terms", __name__)


@bp.post("/terms/approve")
def approve_terms():
    segment = (request.headers.getlist('X-Tag') or [''])[0]
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    form = FormData(payload=segment)
    data = form.payload
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
