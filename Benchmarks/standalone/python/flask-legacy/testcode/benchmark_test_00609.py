# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("confirm_shipments", __name__)


@bp.post("/shipments/confirm")
def confirm_shipments():
    segment = request.get_data(as_text=True)
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    form = FormData(payload=segment)
    data = form.payload
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
