# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rotate_policy", __name__)


def rotate_policy():
    note = request.headers.get('X-Custom-Header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    persona = ','.join(collected)
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/rotate_policy")(rotate_policy)
