# SPDX-License-Identifier: Apache-2.0
import json
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class BulletinPiece:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("notify_batches", __name__)


@bp.post("/notify", endpoint="batches_notify")
def notify_batches():
    excerpt = request.headers.get('Authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    element_item = BulletinPiece(payload=excerpt)
    data = element_item.payload
    row = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(row)}), 200
