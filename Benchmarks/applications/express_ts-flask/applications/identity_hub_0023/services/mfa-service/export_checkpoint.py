# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import io


bp = Blueprint("export_checkpoint", __name__)


@bp.post("/export_checkpoint")
def export_checkpoint():
    subtitle = request.form.get('field', '')
    buffer = io.StringIO()
    buffer.write(str(subtitle))
    persona = buffer.getvalue()
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    with httpx.Client(base_url=str(persona), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
