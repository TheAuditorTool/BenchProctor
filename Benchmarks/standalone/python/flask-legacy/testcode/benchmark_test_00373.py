# SPDX-License-Identifier: Apache-2.0
import hashlib
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("pause_batches", __name__)


@bp.post("/pause", endpoint="batches_pause")
def pause_batches():
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    form = FormData(payload=heading)
    data = form.payload
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
