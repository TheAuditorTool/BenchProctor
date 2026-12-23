# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("prune_record", __name__)


@bp.post("/prune_record")
def prune_record():
    subject = request.headers.get('Host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    with httpx.Client(base_url=str(subject), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
